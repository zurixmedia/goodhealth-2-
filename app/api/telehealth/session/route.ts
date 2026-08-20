import { NextRequest, NextResponse } from "next/server";
import { getAuthenticatedUser } from "../../../../lib/auth";
import {
  getOrCreateTelehealthSession,
  TelehealthAuthorizationError,
} from "../../../../lib/telehealth/service";

export async function POST(request: NextRequest) {
  try {
    const sessionToken = request.cookies.get("gh_session")?.value ?? null;
    const user = await getAuthenticatedUser(sessionToken);

    if (!user) {
      return NextResponse.json(
        { error: "Authentication required." },
        { status: 401 },
      );
    }

    const body = await request.json().catch(() => ({}));
    const appointmentId = body.appointmentId || request.nextUrl.searchParams.get("appointmentId");

    if (!appointmentId) {
      return NextResponse.json(
        { error: "Appointment ID is required." },
        { status: 400 },
      );
    }

    const result = await getOrCreateTelehealthSession(user, appointmentId);
    return NextResponse.json(result, { status: 200 });
  } catch (error) {
    if (error instanceof TelehealthAuthorizationError) {
      return NextResponse.json(
        { error: error.message },
        { status: error.statusCode },
      );
    }

    return NextResponse.json(
      { error: "An error occurred while creating the telehealth session." },
      { status: 500 },
    );
  }
}

export async function GET(request: NextRequest) {
  try {
    const sessionToken = request.cookies.get("gh_session")?.value ?? null;
    const user = await getAuthenticatedUser(sessionToken);

    if (!user) {
      return NextResponse.json(
        { error: "Authentication required." },
        { status: 401 },
      );
    }

    const appointmentId = request.nextUrl.searchParams.get("appointmentId");

    if (!appointmentId) {
      return NextResponse.json(
        { error: "Appointment ID is required." },
        { status: 400 },
      );
    }

    const result = await getOrCreateTelehealthSession(user, appointmentId);
    return NextResponse.json(result, { status: 200 });
  } catch (error) {
    if (error instanceof TelehealthAuthorizationError) {
      return NextResponse.json(
        { error: error.message },
        { status: error.statusCode },
      );
    }

    return NextResponse.json(
      { error: "An error occurred while fetching the telehealth session." },
      { status: 500 },
    );
  }
}
