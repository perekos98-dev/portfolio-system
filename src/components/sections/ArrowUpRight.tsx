// The thin ↗ arrow of the "About" button and the "Contact page" link of the home page; the same drawing
// as on the case covers (WorkCards). Moves a little when its "group" is hovered or focused.
export function ArrowUpRight() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.25"
      className="ml-2 inline-block size-6 align-text-bottom motion-safe:transition-transform motion-safe:duration-300 motion-safe:ease-out motion-safe:group-hover:translate-x-2 motion-safe:group-hover:-translate-y-2 motion-safe:group-focus-within:translate-x-2 motion-safe:group-focus-within:-translate-y-2"
    >
      <path d="M5 19 19 5M8 5h11v11" />
    </svg>
  );
}
