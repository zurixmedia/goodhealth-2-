import { NextResponse, type NextRequest } from "next/server";
import {
  buildSessionCookieOptions,
  getAuthErrorMessage,
  signIn,
} from "../../../../lib/auth";

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as {
      email?: string;
      password?: string;
    };

    const result = await signIn({
      email: body.email ?? "",
      password: body.password ?? "",
    });

    const response = NextResponse.json({ user: result.user }, { status: 200 });
    response.cookies.set(
      buildSessionCookieOptions().name,
      result.sessionToken,
      buildSessionCookieOptions(),
    );
    return response;
  } catch (error) {
    return NextResponse.json(
      { error: getAuthErrorMessage(error) },
      { status: 401 },
    );
  }
}
