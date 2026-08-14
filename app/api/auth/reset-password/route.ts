import { NextResponse, type NextRequest } from "next/server";
import { getAuthErrorMessage, resetPassword } from "@/lib/auth";

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as {
      token?: string;
      password?: string;
    };

    const token = body.token?.trim() ?? "";
    const password = body.password?.trim() ?? "";

    if (!token || !password) {
      return NextResponse.json(
        { error: "A valid reset token and new password are required." },
        { status: 400 },
      );
    }

    await resetPassword({ token, newPassword: password });

    return NextResponse.json({ ok: true }, { status: 200 });
  } catch (error) {
    return NextResponse.json(
      { error: getAuthErrorMessage(error) },
      { status: 400 },
    );
  }
}
