import {
  useId,
  type InputHTMLAttributes,
  type TextareaHTMLAttributes,
} from "react";

type FormFieldProps = Omit<
  InputHTMLAttributes<HTMLInputElement> &
    TextareaHTMLAttributes<HTMLTextAreaElement>,
  "type"
> & {
  /** Власний id поля (для посилань зі зведення помилок). Без нього id створюється сам. */
  id?: string;
  /** Багаторядкове поле (для повідомлення). Кількість рядків: `rows`. */
  multiline?: boolean;
  /** Підказка під полем. Видно, поки немає помилки; з помилкою замість неї текст помилки. */
  hint?: string;
  /** Підпис поля. Завжди стоїть над полем. */
  label: string;
  /** Текст помилки. Якщо задано, поле в стані помилки: межа `danger`, іконка й текст під полем. */
  error?: string;
  /** Тип поля: текст, пошта, телефон. */
  type?: "text" | "email" | "tel";
  /** Заливка поля: `surface` (звичайна) або `canvas` (біле поле, коли підкладка під ним на `surface`). */
  tone?: "surface" | "canvas";
};

const fieldBase =
  "w-full border px-6 py-3 font-sans text-body text-ink " +
  // outline-ink is always set, so the colour transition never touches the focus outline.
  "placeholder:text-ink-muted outline-ink outline-offset-2 focus:outline-2 " +
  "motion-safe:transition-colors motion-safe:duration-200 motion-safe:ease-out";

const fieldDefault = "border-line hover:bg-accent-soft active:border-ink-muted";

const fieldError = "border-danger hover:bg-accent-soft";

// The fill of an enabled field; on a press an invalid field goes back to it.
const fills = {
  surface: { base: "bg-surface", errorActive: "active:bg-surface" },
  canvas: { base: "bg-canvas", errorActive: "active:bg-canvas" },
};

const fieldDisabled =
  "cursor-not-allowed border-line bg-canvas text-ink-muted";

export function FormField({
  label,
  error,
  hint,
  multiline = false,
  id: idProp,
  type = "text",
  tone = "surface",
  disabled = false,
  className = "",
  ...rest
}: FormFieldProps) {
  const generatedId = useId();
  const id = idProp ?? generatedId;
  const hintId = `${id}-hint`;
  const errorId = `${id}-error`;
  const hasError = Boolean(error) && !disabled;
  const hasHint = Boolean(hint) && !hasError;
  const describedBy =
    (hasError ? errorId : hasHint ? hintId : undefined) ??
    rest["aria-describedby"];
  const controlClass = `${fieldBase} ${
    multiline ? "rounded-card" : "rounded-control"
  } ${
    disabled
      ? fieldDisabled
      : hasError
        ? `${fieldError} ${fills[tone].base} ${fills[tone].errorActive}`
        : `${fieldDefault} ${fills[tone].base}`
  }`;

  return (
    <div className={`flex w-full flex-col items-start gap-2 ${className}`}>
      <label htmlFor={id} className="text-caption font-semibold text-ink">
        {label}
      </label>
      {multiline ? (
        <textarea
          {...(rest as TextareaHTMLAttributes<HTMLTextAreaElement>)}
          id={id}
          rows={rest.rows ?? 4}
          disabled={disabled}
          aria-invalid={hasError || undefined}
          aria-describedby={describedBy}
          className={`${controlClass} resize-y`}
        />
      ) : (
        <input
          {...rest}
          id={id}
          type={type}
          disabled={disabled}
          aria-invalid={hasError || undefined}
          aria-describedby={describedBy}
          className={controlClass}
        />
      )}
      {hasError && (
        <p
          id={errorId}
          className="text-caption text-danger"
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            className="me-2 inline-block size-4 align-text-bottom"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          >
            <circle cx="12" cy="12" r="10" />
            <path d="M12 7v6M12 17h.01" />
          </svg>
          <span className="sr-only">Error: </span>
          {error}
        </p>
      )}
      {hasHint && (
        <p id={hintId} className="text-caption text-ink-muted">
          {hint}
        </p>
      )}
    </div>
  );
}
