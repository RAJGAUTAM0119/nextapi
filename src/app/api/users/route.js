import { NextResponse } from "next/server";

const user = { message: "Hello world from backend", status: 200 };

export async function GET() {
  return NextResponse.json(user);
}
