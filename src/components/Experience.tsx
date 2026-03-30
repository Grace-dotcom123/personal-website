import type { ExperienceItem } from "../data/portfolioData";

type ExperienceProps = {
  experiences: ExperienceItem[];
};

export default function Experience({ experiences }: ExperienceProps) {
  return (
    <section
      id="experience"
      className="relative overflow-hidden bg-primary-container px-4 py-20 text-[#fff6ec] sm:px-6 md:px-8 md:py-24"
    >

 <div className="absolute right-4 top-10 hidden font-display text-[120px] uppercase leading-[0.82] tracking-[-0.08em] text-transparent opacity-70 [-webkit-text-stroke:1px_rgba(247,177,28,0.42)] lg:block">
        Experience
        <br />
        Experience
      </div>

      <div className="mx-auto max-w-5xl">
        <p className="mb-4 text-xs font-semibold uppercase tracking-[0.35em] text-[#ffd7b4]">
          Experience
        </p>

        <h2 className="font-display text-4xl leading-[0.9] tracking-[-0.04em] text-[#fff1e0] sm:text-5xl lg:text-6xl">
          Experience
        </h2>

        <div className="relative mt-12 pl-10 sm:pl-14">
          <div className="absolute left-3 top-0 h-full w-[2px] bg-gradient-to-b from-[#f7b11c]/0 via-[#f7b11c]/70 to-[#f7b11c]/0 sm:left-5"></div>

          <div className="space-y-8">
            {experiences.map((item, index) => (
              <article
                key={`${item.role}-${item.company}`}
                className={`relative rounded-[28px] border p-6 shadow-[0_20px_60px_rgba(0,0,0,0.14)] sm:p-7 ${
                  index === 0
                    ? "border-[#f7b11c]/20 bg-[#f7b11c] text-[#231611]"
                    : "border-white/10 bg-[#fff8f3]/10 text-[#fff6ec] backdrop-blur-md"
                }`}
              >
                <div
                  className={`absolute left-[-2.15rem] top-8 h-5 w-5 rounded-full border-4 shadow-lg sm:left-[-2.85rem] ${
                    index === 0
                      ? "border-[#7f0000] bg-[#f7b11c]"
                      : "border-[#7f0000] bg-[#fff8f3]"
                  }`}
                ></div>

                <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                  <span className="rounded-full bg-white/20 px-4 py-2 text-xs font-bold uppercase tracking-[0.2em]">
                    {item.period}
                  </span>

                  {item.featured && (
                    <span className="rounded-full bg-[#231611] px-4 py-2 text-xs font-bold uppercase tracking-[0.2em] text-[#fff1e0]">
                      Featured
                    </span>
                  )}
                </div>

                <h3 className="font-display text-2xl leading-none sm:text-3xl">
                  {item.role}
                </h3>

                <p
                  className={`mt-3 text-sm font-semibold uppercase tracking-[0.16em] ${
                    index === 0 ? "text-[#5a3520]" : "text-[#ffd7b4]"
                  }`}
                >
                  {item.company}
                </p>

                <ul className="mt-5 space-y-3 text-sm leading-7 opacity-95">
                  {item.bullets.map((bullet) => (
                    <li key={bullet} className="flex gap-3">
                      <span className="mt-2 h-2.5 w-2.5 shrink-0 rounded-full bg-current"></span>
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}