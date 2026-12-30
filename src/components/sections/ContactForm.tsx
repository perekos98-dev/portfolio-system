"use client";

import { useActionState, useEffect, useRef, type MouseEvent } from "react";

import { submitContact } from "@/app/actions/contact";
import { Button } from "@/components/Button";
import { FormField } from "@/components/FormField";
import { TextLink } from "@/components/TextLink";
import {
  contactTexts,
  HONEYPOT_NAME,
  initialContactState,
  readContactValues,
  type ContactState,
} from "@/lib/contact-form";

const fieldIds = {
  name: "contact-name",
  email: "contact-email",
  message: "contact-message",
} as const;

// A network or server crash must not lose what the person typed: it becomes the "failed" state.
async function submitSafely(previous: ContactState, formData: FormData): Promise<ContactState> {
  try {
    return await submitContact(previous, formData);
  } catch {
    return { status: "failed", values: readContactValues(formData), errors: {} };
  }
}

type ContactFormProps = {
  /** Show the "Prefer email? … I reply within one working day." block next to the button. The failure text keeps the address. */
  showFallbackContact?: boolean;
  /** Fill of the fields: "canvas" (white) on the home page's plate, "surface" on /contact. */
  fieldTone?: "surface" | "canvas";
};

export function ContactForm({ showFallbackContact = true, fieldTone = "surface" }: ContactFormProps) {
  const [state, formAction, pending] = useActionState(submitSafely, initialContactState);
  const summaryRef = useRef<HTMLDivElement>(null);
  const { values, errors } = state;
  const errorList = (Object.keys(fieldIds) as (keyof typeof fieldIds)[])
    .filter((key) => errors[key])
    .map((key) => ({ key, text: errors[key] as string }));

  // Every new result with errors is a new state object, so the focus moves again after each submit.
  useEffect(() => {
    if (state.status === "invalid") summaryRef.current?.focus();
  }, [state]);

  function focusField(event: MouseEvent<HTMLAnchorElement>, id: string) {
    event.preventDefault();
    document.getElementById(id)?.focus();
  }

  const status =
    state.status === "success" ? contactTexts.success : state.status === "failed" ? contactTexts.failure : "";

  return (
    <div>
      {/* Always in the page; the text is filled in after sending. */}
      <div role="status">
        {status && (
          <p
            className={state.status === "success" ? "text-lead text-ink" : "mb-6 text-body text-danger"}
          >
            {status}
          </p>
        )}
      </div>

      {state.status !== "success" && (
        <>
          {errorList.length > 0 && (
            <div
              ref={summaryRef}
              tabIndex={-1}
              className="mb-6 rounded-card border border-danger p-4 outline-offset-2 focus:outline-2 focus:outline-ink"
            >
              <h3 className="text-body font-semibold text-danger">{contactTexts.summaryTitle}</h3>
              <ul className="mt-2 flex flex-col gap-2">
                {errorList.map(({ key, text }) => (
                  <li key={key}>
                    <a
                      href={`#${fieldIds[key]}`}
                      onClick={(event) => focusField(event, fieldIds[key])}
                      className="text-caption text-danger underline underline-offset-4 outline-offset-2 hover:text-ink focus-visible:outline-2 focus-visible:outline-ink"
                    >
                      {text}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <form
            action={formAction}
            noValidate
            onSubmit={(event) => {
              if (pending) event.preventDefault();
            }}
            className="flex flex-col gap-6"
          >
            <FormField
              tone={fieldTone}
              id={fieldIds.name}
              name="name"
              label="Name"
              type="text"
              autoComplete="name"
              defaultValue={values.name}
              error={errors.name}
            />
            <FormField
              tone={fieldTone}
              id={fieldIds.email}
              name="email"
              label="Email"
              type="email"
              autoComplete="email"
              defaultValue={values.email}
              error={errors.email}
            />
            <FormField
              tone={fieldTone}
              id={fieldIds.message}
              name="message"
              label="Message"
              multiline
              rows={6}
              defaultValue={values.message}
              hint="Up to 1000 characters"
              error={errors.message}
            />

            {/* Honeypot: off the screen, out of the Tab order, hidden from screen readers. */}
            <div aria-hidden="true" className="sr-only">
              <label htmlFor="contact-ref-code">Do not fill in this field</label>
              <input
                id="contact-ref-code"
                name={HONEYPOT_NAME}
                type="text"
                tabIndex={-1}
                autoComplete="off"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-4">
              <div className="w-full *:w-full md:w-auto md:*:w-auto">
                <Button type="submit" loading={pending} className="w-full md:w-auto">
                  {pending ? contactTexts.sending : "Send Request"}
                </Button>
              </div>
              {showFallbackContact && (
                <div className="flex flex-col gap-2 text-caption text-ink">
                  <p>
                    Prefer email?{" "}
                    <TextLink href="mailto:perekos98@gmail.com">perekos98@gmail.com</TextLink>
                  </p>
                  <p>I reply within one working day.</p>
                </div>
              )}
            </div>
          </form>
        </>
      )}
    </div>
  );
}
