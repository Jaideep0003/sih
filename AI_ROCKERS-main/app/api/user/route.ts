import { NextResponse } from "next/server";
import { getSession } from "@/lib/session";

export async function GET(request: Request) {
  const session = await getSession();

  if (session.isLoggedIn) {
    return NextResponse.json({
      isLoggedIn: true,
      id: session.id,
      name: session.name,
      class: session.class,
      avatar: session.avatar,
    });
  } else {
    return NextResponse.json({ isLoggedIn: false }, { status: 401 });
  }
}
