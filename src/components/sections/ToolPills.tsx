// The tool names as outlined pills, for a band in the accent colour (text and border inherit
// canvas). Each pill is revealed on scroll in its turn (ScrollReveal). Used by the Skills section
// of the home page and the Tools section of /about.
export function ToolPills({ items, label }: { items: string[]; label: string }) {
  return (
    <ul aria-label={label} className="flex flex-wrap gap-2">
      {items.map((item) => (
        <li
          key={item}
          data-reveal="block"
          className="rounded-control border border-canvas px-3 py-2 text-caption"
        >
          {item}
        </li>
      ))}
    </ul>
  );
}
