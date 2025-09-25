import { NextResponse } from "next/server";
import { getSession, SessionData } from "@/lib/session";
import users from "@/data/users.json";

export async function POST(request: Request) {
  const session = await getSession();
  const { username, password } = await request.json();

  const user = users.find((u) => u.username === username && u.password === password);

  if (user) {
    session.isLoggedIn = true;
    session.id = user.id;
    session.name = user.name;
    session.class = user.class;
    session.avatar = user.avatar;
    await session.save();
    return NextResponse.json({ success: true });
  } else {
    return NextResponse.json({ success: false, message: "Invalid username or password" }, { status: 401 });
  }
}
