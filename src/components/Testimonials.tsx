import type { TestimonialItem } from "../data/portfolioData";

type TestimonialsProps = {
  testimonials: TestimonialItem[];
};

export default function Testimonials({ testimonials }: TestimonialsProps) {
  return (
    <section
      id="testimonials"
      className="bg-surface px-4 py-20 sm:px-6 md:px-8 md:py-24"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mb-12">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.35em] text-on-tertiary-container">
            Testimonials
          </p>
          <h2 className="font-display text-5xl leading-[0.92] tracking-[-0.04em] text-primary sm:text-6xl">
            Testimonials
          </h2>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          {testimonials.map((item, index) => (
            <article
              key={item.name}
              className={`relative overflow-hidden rounded-[30px] border p-8 shadow-[0_18px_50px_rgba(36,26,6,0.06)] sm:p-10 ${
                index === 0
                  ? "border-outline-variant/10 bg-surface-container-lowest"
                  : "border-[#FE5B2C]/15 bg-surface-container-low"
              }`}
            >
              <span className="absolute left-5 top-2 font-display text-[92px] leading-none text-[#FE5B2C]/22 sm:text-[120px]">
                “
              </span>

              <p className="relative z-10 pt-8 text-lg leading-9 text-on-surface-variant">
                "{item.quote}"
              </p>

              <div className="mt-8 flex items-center gap-4">
                <div className="h-14 w-14 overflow-hidden rounded-full bg-surface">
                  <img
                    src={item.image}
                    alt={item.imageAlt}
                    className="h-full w-full object-cover"
                  />
                </div>

                <div>
                  <p className="font-display text-2xl leading-none text-primary">
                    {item.name}
                  </p>
                  <p className="mt-2 text-xs uppercase tracking-[0.25em] text-on-surface-variant">
                    {item.job}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}