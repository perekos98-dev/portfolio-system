import Link from "next/link";
import { useId, type AnchorHTMLAttributes, type ButtonHTMLAttributes } from "react";

type ButtonProps = Omit<ButtonHTMLAttributes<HTMLButtonElement>, "disabled"> & {
  /** Вигляд кнопки: `primary` — на кольорі accent, `secondary` — без заливки, з межею, `soft` — на світлій підкладці accent-soft, `outline` — без заливки, з межею accent. */
  variant?: "primary" | "secondary" | "soft" | "outline";
  /** Адреса. Якщо задана, замість `button` рендериться посилання (`next/link`) з тим самим виглядом. */
  href?: string;
  /** Розмір: `md` — звичайний, `lg` — великий. */
  size?: "md" | "lg";
  /** Вимкнена кнопка. Лишається у фокусі (aria-disabled), клік не спрацьовує. */
  disabled?: boolean;
  /** Стан відправки: нативний `disabled` і `aria-busy`, вигляд як у вимкненої. Текст задають через children. */
  loading?: boolean;
  /** Пояснення під вимкненою кнопкою, чому вона недоступна. Зв'язане через aria-describedby. */
  disabledReason?: string;
};

const base =
  "inline-flex items-center justify-center rounded-control border-2 font-sans " +
  // outline-ink is always set, so the colour transition never touches the focus outline.
  "outline-ink outline-offset-2 focus-visible:outline-2 " +
  "motion-safe:transition motion-safe:duration-200 motion-safe:ease-out";

const sizes = {
  md: "px-6 py-3 text-button",
  lg: "px-8 py-4 text-lead font-semibold",
};

const variants = {
  primary:
    "border-accent bg-accent text-canvas hover:border-ink hover:bg-ink " +
    "active:border-ink-muted active:bg-ink-muted",
  secondary: "border-ink-muted text-ink hover:bg-accent-soft active:border-ink",
  soft: "border-accent-soft bg-accent-soft text-ink hover:border-ink active:border-accent",
  outline:
    "border-accent text-ink hover:bg-accent-soft active:bg-accent active:text-canvas",
};

// Only for an enabled button: a disabled or loading one does not react to a press.
const pressStyle = "motion-safe:active:scale-98";

const disabledStyle =
  "cursor-not-allowed border-surface bg-surface text-ink-muted";

export function Button({
  variant = "primary",
  size = "md",
  disabled = false,
  loading = false,
  disabledReason,
  className = "",
  onClick,
  type = "button",
  href,
  children,
  ...rest
}: ButtonProps) {
  const reasonId = useId();
  const hasReason = disabled && Boolean(disabledReason);
  const describedBy = hasReason ? reasonId : rest["aria-describedby"];
  const classes = `${base} ${sizes[size]} ${
    disabled || loading ? disabledStyle : `${variants[variant]} ${pressStyle}`
  } ${className}`;

  return (
    <div className="inline-flex flex-col items-start gap-2">
      {href === undefined ? (
        <button
          {...rest}
          type={type}
          disabled={loading}
          aria-busy={loading || undefined}
          aria-disabled={disabled || undefined}
          aria-describedby={describedBy}
          onClick={disabled ? (e) => e.preventDefault() : onClick}
          className={classes}
        >
          {children}
        </button>
      ) : disabled ? (
        // A disabled link has no address, so it cannot be followed; it stays focusable.
        <a
          {...(rest as AnchorHTMLAttributes<HTMLAnchorElement>)}
          role="link"
          tabIndex={0}
          aria-disabled
          aria-describedby={describedBy}
          className={classes}
        >
          {children}
        </a>
      ) : (
        <Link
          {...(rest as AnchorHTMLAttributes<HTMLAnchorElement>)}
          href={href}
          onClick={onClick as AnchorHTMLAttributes<HTMLAnchorElement>["onClick"]}
          className={classes}
        >
          {children}
        </Link>
      )}
      {hasReason && (
        <p id={reasonId} className="text-caption text-ink-muted">
          {disabledReason}
        </p>
      )}
    </div>
  );
}
