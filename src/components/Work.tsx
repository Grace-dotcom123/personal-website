import type { Project } from "../data/portfolioData";

type WorkProps = {
  projects: Project[];
};

const detailItems = [
  { key: "audience", label: "Audience" },
  { key: "context", label: "Context" },
  { key: "situation", label: "Situation" },
  { key: "task", label: "Task" },
  { key: "action", label: "Action" },
  { key: "result", label: "Result" },
] as const;

export default function Work({ projects }: WorkProps) {
  return (
    <section
      id="work"
      className="relative overflow-hidden bg-surface px-4 py-20 sm:px-6 md:px-8 md:py-24"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 max-w-2xl">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.35em] text-on-tertiary-container">
            Portfolio
          </p>
          <h2 className="font-display text-4xl leading-[0.92] tracking-[-0.04em] text-primary sm:text-5xl lg:text-6xl">
            Selected work
          </h2>
        </div>

        <div className="space-y-10">
          {projects.map((project, index) => (
            <article
              key={project.title}
              className="overflow-hidden rounded-[34px] border border-outline-variant/10 bg-surface-container-lowest shadow-[0_24px_70px_rgba(36,26,6,0.08)]"
            >
              <div
                className={`grid gap-0 lg:grid-cols-[0.95fr_1.05fr] ${
                  index % 2 !== 0 ? "lg:[&>*:first-child]:order-2" : ""
                }`}
              >
                <div className="relative min-h-[280px] bg-primary-container sm:min-h-[360px]">
                  <img
                    src={project.image}
                    alt={project.imageAlt}
                    className="h-full w-full object-cover"
                  />
                </div>

                <div className="p-6 sm:p-8 md:p-10">
                  <div className="mb-8">
                    <div className="mb-4 flex flex-wrap gap-2">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-full border border-outline-variant/15 bg-surface px-3 py-1 text-[11px] font-bold uppercase tracking-wide text-primary"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <h3 className="max-w-[620px] font-display text-3xl leading-[0.95] tracking-[-0.03em] text-primary sm:text-4xl lg:text-5xl">
                      {project.title}
                    </h3>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    {detailItems.map((item) => {
                      const value = project[item.key];
                      const isResult = item.key === "result";

                      return (
                        <div
                          key={item.key}
                          className={`rounded-[24px] border p-5 ${
                            isResult
                              ? "border-[#FE5B2C]/20 bg-[#FE5B2C]/8"
                              : "border-outline-variant/10 bg-surface"
                          }`}
                        >
                          <p
                            className={`mb-3 text-[11px] font-semibold uppercase tracking-[0.22em] ${
                              isResult
                                ? "text-[#D94E23]"
                                : "text-on-tertiary-container"
                            }`}
                          >
                            {item.label}
                          </p>

                          <p className="text-sm leading-7 text-on-surface-variant">
                            {value}
                          </p>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}