// The thin arrow of the "About" button, the "Contact page" link, the external TextLink and the /contact
// tiles (an SVG, because iOS draws the arrow character as an emoji); the same drawing as on the case
// covers (WorkCards). Moves a little when its "group" is hovered or focused.
// "className" sets the size and the place.
export function ArrowUpRight({ className = "ml-2 size-6 align-text-bottom" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.25"
      className={`inline-block ${className} motion-safe:transition-transform motion-safe:duration-300 motion-safe:ease-out motion-safe:group-hover:translate-x-2 motion-safe:group-hover:-translate-y-2 motion-safe:group-focus-within:translate-x-2 motion-safe:group-focus-within:-translate-y-2`}
    >
      <path d="M5 19 19 5M8 5h11v11" />
    </svg>
  );
}
