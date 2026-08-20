import crypto from "crypto";

export interface DailyRoomOptions {
  expirationTimeSeconds?: number;
}

export interface DailyMeetingTokenOptions {
  roomName: string;
  isOwner: boolean;
  userName: string;
  userId: string;
  notBeforeSeconds?: number;
  expirationTimeSeconds?: number;
}

export interface DailyRoomResponse {
  id: string;
  name: string;
  url: string;
  privacy: string;
  created_at: string;
  config: Record<string, unknown>;
}

export interface DailyTokenResponse {
  token: string;
}

export class DailyClientError extends Error {
  constructor(
    message: string,
    public statusCode: number = 500,
  ) {
    super(message);
    this.name = "DailyClientError";
  }
}

export function getDailyConfig() {
  const apiKey = process.env.DAILY_API_KEY?.trim() || "";
  const domain = process.env.DAILY_DOMAIN?.trim() || "";
  const webhookSecret = process.env.DAILY_WEBHOOK_SECRET?.trim() || "";

  const isConfigured = Boolean(apiKey && domain);
  const isWebhookConfigured = Boolean(
    webhookSecret && !webhookSecret.includes("..."),
  );

  return {
    apiKey,
    domain,
    webhookSecret,
    isConfigured,
    isWebhookConfigured,
  };
}

/**
 * Creates an ephemeral private Daily room using randomized UUID for HIPAA compliance.
 * Provider secret keys remain strictly on the server.
 */
export async function createDailyRoom(
  options: DailyRoomOptions = {},
): Promise<DailyRoomResponse> {
  const { apiKey, isConfigured } = getDailyConfig();

  if (!isConfigured) {
    throw new DailyClientError(
      "Daily provider credentials (DAILY_API_KEY / DAILY_DOMAIN) are not configured.",
      503,
    );
  }

  // HIPAA requirement: Generate random room name (UUID) to avoid PHI/PII in room names
  const randomRoomName = `gh-room-${crypto.randomUUID()}`;

  const exp = options.expirationTimeSeconds
    ? Math.floor(options.expirationTimeSeconds)
    : Math.floor(Date.now() / 1000) + 7200; // Default 2 hours expiry

  const response = await fetch("https://api.daily.co/v1/rooms", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      name: randomRoomName,
      privacy: "private",
      properties: {
        exp,
        eject_at_room_exp: true,
        enable_chat: false,
        enable_knocking: false,
      },
    }),
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new DailyClientError(
      `Daily API room creation failed (${response.status}): ${errorText}`,
      response.status,
    );
  }

  const data = (await response.json()) as DailyRoomResponse;
  return data;
}

/**
 * Creates a short-lived Daily meeting token (JWT) with strict role scoping.
 * Patient gets participant rights (is_owner: false); Doctor gets host rights (is_owner: true).
 */
export async function createDailyMeetingToken(
  options: DailyMeetingTokenOptions,
): Promise<string> {
  const { apiKey, isConfigured } = getDailyConfig();

  if (!isConfigured) {
    throw new DailyClientError(
      "Daily provider credentials (DAILY_API_KEY) are not configured.",
      503,
    );
  }

  const nbf = options.notBeforeSeconds
    ? Math.floor(options.notBeforeSeconds)
    : Math.floor(Date.now() / 1000) - 60;

  const exp = options.expirationTimeSeconds
    ? Math.floor(options.expirationTimeSeconds)
    : Math.floor(Date.now() / 1000) + 7200;

  const response = await fetch("https://api.daily.co/v1/meeting-tokens", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      properties: {
        room_name: options.roomName,
        is_owner: options.isOwner,
        user_name: options.userName,
        user_id: options.userId,
        nbf,
        exp,
      },
    }),
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new DailyClientError(
      `Daily API meeting token creation failed (${response.status}): ${errorText}`,
      response.status,
    );
  }

  const data = (await response.json()) as DailyTokenResponse;
  return data.token;
}

/**
 * Verifies Daily Webhook HMAC SHA-256 signature against current official Daily specification:
 * Header: X-Webhook-Signature
 * Header: X-Webhook-Timestamp
 * Format: `${timestamp}.${rawBody}`
 * Key: Base64-decoded DAILY_WEBHOOK_SECRET
 * Stale check: Rejects requests older than maxAgeSeconds (default 300s / 5 minutes)
 */
export function verifyDailyWebhookSignature(
  rawBody: string,
  signatureHeader: string | null,
  timestampHeader: string | null,
  maxAgeSeconds = 300,
): boolean {
  const { webhookSecret, isWebhookConfigured } = getDailyConfig();

  if (!isWebhookConfigured || !signatureHeader) {
    return false;
  }

  try {
    // If timestamp header is present, enforce replay attack check & timestamp string concats
    if (timestampHeader) {
      const timestampNum = parseInt(timestampHeader.trim(), 10);
      if (isNaN(timestampNum)) return false;

      const currentTimestampSeconds = Math.floor(Date.now() / 1000);
      if (Math.abs(currentTimestampSeconds - timestampNum) > maxAgeSeconds) {
        return false; // Stale timestamp (replay attack prevention)
      }
    }

    const timestampToUse = timestampHeader ? timestampHeader.trim() : "";
    const stringToSign = timestampToUse
      ? `${timestampToUse}.${rawBody}`
      : rawBody;

    // Decode Base64 secret if valid Base64 string
    let secretKey: Buffer;
    try {
      const decoded = Buffer.from(webhookSecret, "base64");
      secretKey = decoded.length > 0 ? decoded : Buffer.from(webhookSecret, "utf-8");
    } catch {
      secretKey = Buffer.from(webhookSecret, "utf-8");
    }

    const computedHmacBase64 = crypto
      .createHmac("sha256", secretKey)
      .update(stringToSign)
      .digest("base64");

    const sigTrimmed = signatureHeader.trim();

    // Constant-time comparison
    const sigBuffer = Buffer.from(sigTrimmed);
    const computedBase64Buffer = Buffer.from(computedHmacBase64);

    if (sigBuffer.length === computedBase64Buffer.length) {
      if (crypto.timingSafeEqual(sigBuffer, computedBase64Buffer)) {
        return true;
      }
    }

    // Hex digest fallback check if signature was provided in Hex
    const computedHmacHex = crypto
      .createHmac("sha256", secretKey)
      .update(stringToSign)
      .digest("hex");

    const computedHexBuffer = Buffer.from(computedHmacHex);
    if (sigBuffer.length === computedHexBuffer.length) {
      return crypto.timingSafeEqual(sigBuffer, computedHexBuffer);
    }

    return false;
  } catch {
    return false;
  }
}
