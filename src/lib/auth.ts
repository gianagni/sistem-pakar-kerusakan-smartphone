import { createHash } from "crypto";
import { cookies } from "next/headers";

export const ADMIN_COOKIE = "sp_admin";

export function sha256(text: string): string {
  return createHash("sha256").update(text).digest("hex");
}

/** Login admin sederhana dari env. Password tidak pernah disimpan di repo. */
export function verifyAdmin(username: string, password: string): boolean {
  const envUser = process.env.ADMIN_USERNAME || "admin";
  const envHash = process.env.ADMIN_PASSWORD_HASH || "";
  if (!envHash) return false;
  return username === envUser && sha256(password) === envHash;
}

export async function isAdmin(): Promise<boolean> {
  const store = await cookies();
  return store.get(ADMIN_COOKIE)?.value === "1";
}
