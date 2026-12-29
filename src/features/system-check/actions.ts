"use server";

import { revalidatePath } from "next/cache";
import { isLive } from "@/lib/env";

/** Proves on the host that server actions run and that a stored page refreshes without a new deployment. */
export async function refreshSystemCheck() {
  if (isLive) throw new Error("Not available on the live site.");
  revalidatePath("/style-guide/system-check");
}
