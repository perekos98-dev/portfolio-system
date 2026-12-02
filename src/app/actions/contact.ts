"use server";

import {
  HONEYPOT_NAME,
  initialContactState,
  readContactValues,
  validateContact,
  type ContactState,
} from "@/lib/contact-form";

// Checks the fields on the server and returns the typed values together with the errors, so the form
// can put them back (React 19 resets uncontrolled fields after every action). It does not send mail yet.
export async function submitContact(
  _previous: ContactState,
  formData: FormData,
): Promise<ContactState> {
  // Honeypot: a filled trap looks like a success to the bot, and nothing happens.
  const trap = formData.get(HONEYPOT_NAME);
  if (typeof trap === "string" && trap !== "") {
    return { ...initialContactState, status: "success" };
  }

  const values = readContactValues(formData);
  const errors = validateContact(values);
  if (Object.keys(errors).length > 0) {
    return { status: "invalid", values, errors };
  }

  // The email is sent here in the next step.
  return { status: "success", values, errors: {} };
}
