import { connection } from "next/server";

export async function FooterYear() {
  await connection();
  return <>{new Date().getFullYear()}</>;
}
