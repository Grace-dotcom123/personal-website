import type { SkillCategory } from "../data/portfolioData";

type SkillsProps = {
  skillCategories: SkillCategory[];
};

const iconMap: Record<string, string> = {
  HTML: "https://skillicons.dev/icons?i=html",
  CSS: "https://skillicons.dev/icons?i=css",
  JavaScript: "https://skillicons.dev/icons?i=js",
  TypeScript: "https://skillicons.dev/icons?i=ts",
  React: "https://skillicons.dev/icons?i=react",
  "Tailwind CSS": "https://skillicons.dev/icons?i=tailwind",
  "Node.js": "https://skillicons.dev/icons?i=nodejs",
  "Express.js": "https://skillicons.dev/icons?i=express",
  PostgreSQL: "https://skillicons.dev/icons?i=postgres",
  MongoDB: "https://skillicons.dev/icons?i=mongodb",
  Git: "https://skillicons.dev/icons?i=git",
  GitHub: "https://skillicons.dev/icons?i=github",
  Vite: "https://skillicons.dev/icons?i=vite",
  Docker: "https://skillicons.dev/icons?i=docker",
  Figma: "https://skillicons.dev/icons?i=figma",
};

function getFallbackLetters(skill: string) {
  const words = skill.replace(/[.+/]/g, " ").split(" ").filter(Boolean);

  if (words.length === 1) {
    return words[0].slice(0, 2).toUpperCase();
  }

  return words
    .slice(0, 2)
    .map((word) => word[0])
    .join("")
    .toUpperCase();
}

export default function Skills({ skillCategories }: SkillsProps) {
  return (
    <section
      id="skills"
      className="relative overflow-hidden bg-primary-container px-4 py-20 text-[#fff6ec] sm:px-6 md:px-8 md:py-24"
    >
      <div className="absolute right-4 top-10 hidden font-display text-[120px] uppercase leading-[0.82] tracking-[-0.08em] text-transparent opacity-70 [-webkit-text-stroke:1px_rgba(247,177,28,0.42)] lg:block">
        Skills
        <br />
        Skills
      </div>

      <div className="mx-auto max-w-6xl">
        <p className="mb-4 text-xs font-semibold uppercase tracking-[0.35em] text-[#ffd7b4]">
          Technical Skills
        </p>

        <h2 className="font-display text-4xl leading-[0.9] tracking-[-0.04em] text-[#fff1e0] sm:text-5xl lg:text-6xl">
          My Skills
        </h2>

        <p className="mt-5 max-w-2xl text-base leading-8 text-[#fff1e0]/80">
          A selection of tools and technologies I use to build structured,
          responsive, and user-focused web experiences.
        </p>

        <div className="mt-12 space-y-12">
          {skillCategories.map((category, categoryIndex) => (
            <div key={category.title}>
              <div className="mb-6 flex items-center gap-4">
                <div className="h-[2px] w-10 bg-[#f7b11c]"></div>
                <h3 className="font-display text-2xl leading-none text-[#fff1e0] sm:text-3xl">
                  {category.title}
                </h3>
              </div>

              <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
                {category.items.map((item, itemIndex) => {
                  const accent = false;

                  return (
                    <div
                      key={`${category.title}-${item}`}
                      className={`group flex min-h-[190px] flex-col items-center justify-center rounded-[28px] border p-5 text-center shadow-[0_18px_50px_rgba(0,0,0,0.16)] transition-transform duration-300 hover:-translate-y-1 ${
                        accent
                          ? "border-[#f7b11c]/20 bg-[#f7b11c] text-[#231611]"
                          : "border-white/10 bg-[#fff8f3]/10 text-[#fff6ec] backdrop-blur-md"
                      }`}
                    >
                      <div
                        className={`mb-5 flex h-20 w-20 items-center justify-center rounded-[24px] ${
                          accent ? "bg-white/20" : "bg-black/10"
                        }`}
                      >
                        {iconMap[item] ? (
                          <img
                            src={iconMap[item]}
                            alt={item}
                            className="h-12 w-12 object-contain"
                            loading="lazy"
                          />
                        ) : (
                          <span
                            className={`font-display text-2xl ${
                              accent ? "text-[#231611]" : "text-[#fff1e0]"
                            }`}
                          >
                            {getFallbackLetters(item)}
                          </span>
                        )}
                      </div>

                      <h4
                        className={`text-base font-semibold leading-6 ${
                          accent ? "text-[#231611]" : "text-[#fff6ec]"
                        }`}
                      >
                        {item}
                      </h4>

                      <p
                        className={`mt-2 text-[11px] uppercase tracking-[0.18em] ${
                          accent ? "text-[#5a3520]" : "text-[#ffd7b4]"
                        }`}
                      >
                        Skill
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}