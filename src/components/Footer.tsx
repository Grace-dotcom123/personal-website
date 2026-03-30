import type { PersonalInfo } from "../data/portfolioData";

type FooterProps = {
  personalInfo: PersonalInfo;
};

export default function Footer({ personalInfo }: FooterProps) {
  return (
    <footer className="bg-[#201512] px-4 py-10 text-white sm:px-6 md:px-8">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 text-center md:flex-row md:text-left">
        <div>
          <p className="font-display text-3xl leading-none text-[#fff1e0]">
            {personalInfo.brand}
          </p>
          <p className="mt-2 text-sm text-white/60">
            © 2026 {personalInfo.brand} Personal Website
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-white/75">
          <a href={personalInfo.linkedin} target="_blank" rel="noreferrer">
            LinkedIn
          </a>
          <a href={personalInfo.github} target="_blank" rel="noreferrer">
            GitHub
          </a>
          <a href={personalInfo.twitter} target="_blank" rel="noreferrer">
            X
          </a>
        </div>
      </div>
    </footer>
  );
}