import { NextRequest, NextResponse } from "next/server";
import {
  getAuthenticatedUser,
  getAuthErrorMessage,
} from "../../../../lib/auth";

export async function GET(request: NextRequest) {
  try {
    const sessionToken = request.cookies.get("gh_session")?.value ?? null;
    const user = await getAuthenticatedUser(sessionToken);

    if (!user) {
      return NextResponse.json({ user: null }, { status: 401 });
    }

    return NextResponse.json({ user }, { status: 200 });
  } catch (error) {
    return NextResponse.json(
      { error: getAuthErrorMessage(error) },
      { status: 401 },
    );
  }
}
