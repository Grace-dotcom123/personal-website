import type { PersonalInfo } from "../data/portfolioData";

type HeroProps = {
  personalInfo: PersonalInfo;
};

export default function Hero({ personalInfo }: HeroProps) {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-surface px-4 pb-24 pt-28 sm:px-6 md:px-8 md:pt-32"
    >
      <div className="absolute inset-x-0 top-0 h-[68%] bg-primary-container"></div>
      <div className="absolute bottom-0 left-0 right-0 h-[32%] bg-[#2b1a16]"></div>

      <div className="relative mx-auto max-w-7xl">
        <div className="relative min-h-[760px] lg:min-h-[820px]">
          <div className="absolute left-4 top-8 hidden font-display text-[60px] uppercase leading-[0.82] tracking-[-0.05em] text-[#f4e4d2]/95 md:block lg:text-[96px]">
            Portfolio
          </div>

          <div className="relative z-10 grid items-center gap-10 pt-20 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16 lg:pt-24">
            <div className="order-2 lg:order-1">
              <div className="relative mx-auto w-full max-w-[380px] sm:max-w-[420px] lg:ml-8 lg:mr-0">
                <div className="absolute -left-5 top-10 h-16 w-16 rounded-2xl bg-secondary-container/50 blur-xl"></div>
                <div className="absolute -right-4 bottom-12 h-10 w-10 rounded-full bg-[#FE5B2C]"></div>

                <div className="relative overflow-hidden rounded-[28px] border border-white/10 shadow-[0_30px_90px_rgba(0,0,0,0.25)]">
                  <img
                    src={personalInfo.profileImage}
                    alt={personalInfo.name}
                    className="h-[420px] w-full object-cover object-center sm:h-[520px] lg:h-[580px]"
                  />
                </div>

                <div className="absolute -left-10 bottom-0 z-20 hidden font-display text-[75px] uppercase leading-[0.82] tracking-[-0.05em] text-transparent opacity-80 [-webkit-text-stroke:1px_#FE5B2C] lg:block">
                  <div>Full</div>
                  <div>Stack</div>
                  <div>Developer</div>
                </div>
              </div>
            </div>

            <div className="order-1 flex flex-col justify-center lg:order-2 lg:pl-6">
              <div className="relative z-10 max-w-[520px]">
                <p className="mb-4 text-xs font-semibold uppercase tracking-[0.38em] text-[#ffd7b4]">
                  {personalInfo.name}
                </p>

                <h1 className="font-display text-4xl leading-[0.9] tracking-[-0.05em] text-[#fff6ec] sm:text-5xl lg:text-[76px]">
                  {personalInfo.role}
                </h1>

                <p className="mt-6 max-w-[500px] text-base leading-8 text-[#fff1e0]/88 sm:text-lg">
                  {personalInfo.heroDescription}
                </p>

                <div className="mt-8 flex flex-wrap gap-4">
                  <a
                    href="#work"
                    className="rounded-full bg-secondary-container px-6 py-3 text-sm font-semibold text-on-secondary shadow-[0_14px_34px_rgba(181,37,23,0.24)] transition-transform hover:-translate-y-0.5 sm:px-7 sm:py-4 sm:text-base"
                  >
                    View work
                  </a>

                  <a
                    href="#about"
                    className="rounded-full bg-[#fff1e0] px-6 py-3 text-sm font-semibold text-primary transition-transform hover:-translate-y-0.5 sm:px-7 sm:py-4 sm:text-base"
                  >
                    About
                  </a>
                </div>
              </div>
            </div>
          </div>

          <a
            href="#about"
            className="absolute bottom-6 left-1/2 z-20 flex h-20 w-20 -translate-x-1/2 items-center justify-center rounded-full bg-[#f7b11c] text-center text-sm font-semibold leading-4 text-[#2b1a16] shadow-[0_18px_40px_rgba(0,0,0,0.22)] transition-transform hover:scale-105 sm:h-24 sm:w-24 sm:text-base sm:leading-5"
          >
            Scroll
            <br />
            down
          </a>
        </div>
      </div>
    </section>
  );
}