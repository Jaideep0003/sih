import { NextResponse } from "next/server";
import { getSession } from "@/lib/session";

export async function GET(request: Request) {
  const session = await getSession();
  session.destroy();
  return NextResponse.json({ success: true });
}
