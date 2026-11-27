import { NextResponse } from "next/server";
import { isAdmin } from "@/lib/auth";
import { getStore } from "@/lib/store";

export async function GET() {
  if (!(await isAdmin())) {
    return NextResponse.json({ error: "Belum login admin." }, { status: 401 });
  }
  return NextResponse.json({ consultations: getStore().consultations });
}
