import { NextResponse, type NextRequest } from "next/server";
import {
  buildSessionCookieOptions,
  getAuthErrorMessage,
  signOut,
} from "../../../../lib/auth";

export async function POST(request: NextRequest) {
  try {
    const cookieValue = request.cookies.get("gh_session")?.value ?? null;
    await signOut(cookieValue);

    const response = NextResponse.json({ ok: true }, { status: 200 });
    response.cookies.set(buildSessionCookieOptions().name, "", {
      ...buildSessionCookieOptions(),
      maxAge: 0,
    });
    return response;
  } catch (error) {
    return NextResponse.json(
      { error: getAuthErrorMessage(error) },
      { status: 400 },
    );
  }
}
