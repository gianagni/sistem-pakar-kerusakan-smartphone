import { NextResponse } from "next/server";
import { ADMIN_COOKIE, verifyAdmin } from "@/lib/auth";

export async function POST(req: Request) {
  const body = await req.json().catch(() => ({}));
  if (!verifyAdmin(String(body.username || ""), String(body.password || ""))) {
    return NextResponse.json({ error: "Login gagal." }, { status: 401 });
  }
  const res = NextResponse.json({ ok: true });
  res.cookies.set(ADMIN_COOKIE, "1", { httpOnly: true, path: "/", maxAge: 60 * 60 * 8 });
  return res;
}
