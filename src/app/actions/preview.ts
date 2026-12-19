"use server";

import { draftMode } from "next/headers";
import { redirect } from "next/navigation";

/** Turns preview mode off. The list of works is opened: the current page may be a draft. */
export async function exitPreview() {
  (await draftMode()).disable();
  redirect("/work");
}
