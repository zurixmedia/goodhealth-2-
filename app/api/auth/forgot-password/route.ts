import { NextResponse, type NextRequest } from "next/server";
import { createPasswordResetToken, getAuthErrorMessage } from "@/lib/auth";

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as {
      email?: string;
    };

    const email = body.email?.trim() ?? "";

    if (!email) {
      return NextResponse.json(
        { error: "Email is required." },
        { status: 400 },
      );
    }

    await createPasswordResetToken(email);

    return NextResponse.json(
      {
        ok: true,
        message:
          "If an account exists for that email, a reset flow can be issued. Please continue with the appropriate recovery path.",
      },
      { status: 200 },
    );
  } catch (error) {
    return NextResponse.json(
      { error: getAuthErrorMessage(error) },
      { status: 400 },
    );
  }
}
