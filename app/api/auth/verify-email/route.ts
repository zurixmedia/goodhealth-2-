import { NextResponse, type NextRequest } from "next/server";
import { getAuthErrorMessage, verifyEmailToken } from "@/lib/auth";

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as {
      token?: string;
    };

    const token = body.token?.trim() ?? "";

    if (!token) {
      return NextResponse.json(
        { error: "A valid verification token is required." },
        { status: 400 },
      );
    }

    const user = await verifyEmailToken(token);

    if (!user) {
      return NextResponse.json(
        { error: "Invalid or expired verification token." },
        { status: 400 },
      );
    }

    return NextResponse.json(
      { ok: true, message: "Email verified successfully." },
      { status: 200 },
    );
  } catch (error) {
    return NextResponse.json(
      { error: getAuthErrorMessage(error) },
      { status: 400 },
    );
  }
}
