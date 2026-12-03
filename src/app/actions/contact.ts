"use server";

import { Resend } from "resend";
import {
  HONEYPOT_NAME,
  initialContactState,
  readContactValues,
  validateContact,
  type ContactState,
} from "@/lib/contact-form";

// Checks the fields on the server, sends the request by email through Resend and returns the typed values
// together with the errors, so the form can put them back (React 19 resets uncontrolled fields after every action).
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

  try {
    const apiKey = process.env.RESEND_API_KEY;
    if (!apiKey) throw new Error("RESEND_API_KEY is not set");

    // The client is created here, not at file level, so a missing key fails one request, not the whole module.
    const resend = new Resend(apiKey);
    const { error } = await resend.emails.send({
      from: "Портфоліо <onboarding@resend.dev>",
      to: "perekos98@gmail.com",
      replyTo: values.email,
      subject: `Заявка з сайту від ${values.name}`,
      text: `Ім'я: ${values.name}\nПошта: ${values.email}\n\nПовідомлення:\n${values.message}`,
    });
    if (error) throw new Error(`${error.name}: ${error.message}`);
  } catch (error) {
    // Resend returns { data, error } instead of throwing, so both ways end here. The message has no key.
    console.error("Contact form: email was not sent.", error instanceof Error ? error.message : error);
    return { status: "failed", values, errors: {} };
  }

  return { status: "success", values, errors: {} };
}
