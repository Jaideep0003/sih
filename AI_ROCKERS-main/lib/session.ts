import { getIronSession, IronSession, IronSessionData } from "iron-session";
import { cookies } from "next/headers";

export const sessionOptions = {
  password: process.env.SECRET_COOKIE_PASSWORD as string,
  cookieName: "user-session",
  cookieOptions: {
    secure: process.env.NODE_ENV === "production",
  },
};

export interface SessionData extends IronSessionData {
  isLoggedIn: boolean;
  id: string;
  name: string;
  class: string;
  avatar: string;
}

export function getSession() {
  return getIronSession<SessionData>(cookies(), sessionOptions);
}
