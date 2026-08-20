import { NextResponse, type NextRequest } from "next/server";
import { getAuthErrorMessage, registerUser } from "../../../../lib/auth";

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as {
      email?: string;
      password?: string;
      name?: string;
      role?: "PATIENT" | "DOCTOR";
      specialization?: string;
      licenseNumber?: string;
      yearsOfExperience?: number;
    };

    const user = await registerUser({
      email: body.email ?? "",
      password: body.password ?? "",
      name: body.name ?? null,
      role: body.role === "DOCTOR" ? "DOCTOR" : "PATIENT",
      specialization: body.specialization ?? null,
      licenseNumber: body.licenseNumber ?? null,
      yearsOfExperience: body.yearsOfExperience ?? null,
    });

    return NextResponse.json({ user }, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { error: getAuthErrorMessage(error) },
      { status: 400 },
    );
  }
}
