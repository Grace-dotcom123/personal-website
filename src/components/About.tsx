import type { PersonalInfo } from "../data/portfolioData";

type AboutProps = {
  personalInfo: PersonalInfo;
};

export default function About({ personalInfo }: AboutProps) {
  return (
    <section
      id="about"
      className="relative overflow-hidden bg-surface px-4 py-20 sm:px-6 md:px-8 md:py-24"
    >
      <div className="absolute right-0 top-10 hidden font-display text-[120px] uppercase leading-[0.82] tracking-[-0.07em] text-transparent opacity-70 [-webkit-text-stroke:1px_rgba(254,91,44,0.22)] lg:block">
        About
        <br />
        About
      </div>

      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[0.95fr_1.05fr]">
        <div>
          <h2 className="font-display text-5xl leading-[0.92] tracking-[-0.04em] text-primary sm:text-6xl lg:text-7xl">
            Hello,
            <br />
            I’m Grace!
          </h2>

          <p className="mt-8 max-w-xl text-lg leading-9 text-on-surface-variant">
            {personalInfo.bio}
          </p>

          <p className="mt-6 max-w-xl text-base leading-8 text-on-surface-variant/90">
            {personalInfo.coreSkillsSummary}
          </p>

          <div className="mt-10 flex flex-wrap gap-3">
            {personalInfo.keyValues.map((value) => (
              <span
                key={value}
                className="rounded-full bg-secondary-container px-5 py-3 text-sm font-semibold text-on-secondary shadow-[0_12px_24px_rgba(181,37,23,0.14)]"
              >
                {value}
              </span>
            ))}
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-[540px]">
          <div className="absolute left-8 top-8 h-[100%] w-[72%] rounded-[26px] bg-primary-container"></div>
          <div className="relative z-10 ml-auto w-[84%] overflow-hidden rounded-[24px]">
            <img
              src={personalInfo.profileImage}
              alt={personalInfo.name}
              className="h-[560px] w-full object-cover"
            />
          </div>

        </div>
      </div>
    </section>
  );
}