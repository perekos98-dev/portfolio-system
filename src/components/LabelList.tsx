type LabelListProps = {
  /** Підписи в порядку показу. Між сусідніми стоїть крапка. */
  items: string[];
  /** Підпис списку для скрінрідерів. Не задано: без підпису. */
  label?: string;
};

// Every label owns the dot to its left (inside its pl-6 / md:pl-8 zone). The list is shifted left by
// one zone and the wrapper clips it, so the dot of the first label of any line, including a line
// that starts after a wrap, is cut off and a line never starts with a dot.
export function LabelList({ items, label }: LabelListProps) {
  return (
    <div className="overflow-hidden">
      <ul
        aria-label={label}
        className="-ml-6 flex flex-wrap items-center font-sans text-caption text-ink md:-ml-8"
      >
        {items.map((item) => (
          <li key={item} className="relative flex items-center pl-6 md:pl-8">
            <span
              aria-hidden="true"
              className="absolute left-2 top-1/2 size-2 -translate-y-1/2 rounded-control bg-accent md:left-3"
            />
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}
