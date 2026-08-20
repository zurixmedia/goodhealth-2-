import { NextRequest, NextResponse } from "next/server";
import { verifyDailyWebhookSignature } from "../../../../lib/telehealth/daily-client";
import { prisma } from "../../../../lib/prisma";

export async function POST(request: NextRequest) {
  try {
    const rawBody = await request.text();
    
    // Support official Daily webhook headers and legacy fallback
    const signatureHeader =
      request.headers.get("x-webhook-signature") ||
      request.headers.get("x-daily-signature");
    const timestampHeader = request.headers.get("x-webhook-timestamp");

    // Verify Daily webhook signature
    const isValid = verifyDailyWebhookSignature(
      rawBody,
      signatureHeader,
      timestampHeader,
    );

    if (!isValid) {
      return NextResponse.json(
        { error: "Invalid webhook signature or stale timestamp." },
        { status: 401 },
      );
    }

    const payload = JSON.parse(rawBody);
    const eventType = payload.event || payload.type;
    const roomName = payload.room || payload.payload?.room;

    if (!roomName) {
      return NextResponse.json({ received: true }, { status: 200 });
    }

    // Find active call by providerRoomName
    const call = await prisma.call.findFirst({
      where: { providerRoomName: roomName },
      orderBy: { createdAt: "desc" },
    });

    if (!call) {
      return NextResponse.json({ received: true, message: "Call record not found" }, { status: 200 });
    }

    const now = new Date();

    // Idempotency & Lifecycle Event Handling
    if (eventType === "meeting.started") {
      if (call.status !== "IN_PROGRESS") {
        await prisma.call.update({
          where: { id: call.id },
          data: {
            status: "IN_PROGRESS",
            startedAt: call.startedAt || now,
          },
        });
      }
    } else if (eventType === "meeting.ended") {
      if (call.status !== "COMPLETED") {
        await prisma.call.update({
          where: { id: call.id },
          data: {
            status: "COMPLETED",
            endedAt: call.endedAt || now,
          },
        });
      }
    } else if (eventType === "participant.joined") {
      const participantId = payload.participant?.user_id;
      if (participantId === call.callerId && !call.patientJoinedAt) {
        await prisma.call.update({
          where: { id: call.id },
          data: { patientJoinedAt: now },
        });
      } else if (participantId === call.calleeId && !call.doctorJoinedAt) {
        await prisma.call.update({
          where: { id: call.id },
          data: { doctorJoinedAt: now },
        });
      }
    }

    return NextResponse.json(
      { received: true, event: eventType },
      { status: 200 },
    );
  } catch {
    return NextResponse.json(
      { error: "Internal webhook processing error." },
      { status: 500 },
    );
  }
}
