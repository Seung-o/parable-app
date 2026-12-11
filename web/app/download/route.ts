import { NextResponse } from "next/server";

import { LATEST_RELEASE_URL, getLatestRelease } from "@/lib/release";

export const dynamic = "force-dynamic";

/** `/download` → the latest Apple Silicon dmg, or the release page if the manifest can't be read. */
export async function GET() {
  const release = await getLatestRelease();
  return NextResponse.redirect(release?.dmgUrl ?? LATEST_RELEASE_URL, 302);
}
