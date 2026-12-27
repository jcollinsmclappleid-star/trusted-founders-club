import { headers } from "next/headers";

export async function requestHost() {
  const headerList = await headers();
  const raw = headerList.get("x-forwarded-host") ?? headerList.get("host") ?? "";
  return raw.split(",")[0].trim().toLowerCase().replace(/:\d+$/, "");
}
