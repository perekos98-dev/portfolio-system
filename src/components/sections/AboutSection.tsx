// Skeleton: heading only. From 1024 px the heading takes the left third; the content will go in the right two thirds.
export function AboutSection() {
  return (
    <section id="about" aria-labelledby="about-heading" className="mt-section scroll-mt-8">
      <div className="mx-auto w-full max-w-page px-4 md:px-8 lg:grid lg:grid-cols-3 lg:gap-8">
        <h2 id="about-heading" className="text-heading font-bold text-ink">
          About Me
        </h2>
      </div>
    </section>
  );
}
