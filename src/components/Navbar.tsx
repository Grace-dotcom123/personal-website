import { useEffect, useState } from "react";
import type { PersonalInfo } from "../data/portfolioData";

type NavbarProps = {
  personalInfo: PersonalInfo;
};

const navItems = [
  { label: "Home", href: "#home", id: "home" },
  { label: "About", href: "#about", id: "about" },
  { label: "Skills", href: "#skills", id: "skills" },
  { label: "Portfolio", href: "#work", id: "work" },
  { label: "Experience", href: "#experience", id: "experience" },
  { label: "Testimonial", href: "#testimonials", id: "testimonials" },
  { label: "Contact", href: "#contact", id: "contact" },
];

export default function Navbar({ personalInfo }: NavbarProps) {
  const [activeSection, setActiveSection] = useState("home");
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const sections = navItems.map((item) => document.getElementById(item.id));
      const scrollPosition = window.scrollY + 180;

      for (let i = sections.length - 1; i >= 0; i--) {
        const section = sections[i];
        if (!section) continue;
        if (scrollPosition >= section.offsetTop) {
          setActiveSection(navItems[i].id);
          break;
        }
      }
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleLinkClick = (id: string) => {
    setActiveSection(id);
    setIsOpen(false);
  };

  return (
    <nav className="fixed inset-x-0 top-0 z-50 border-b border-outline-variant/10 bg-[#fff8f3]/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 md:px-8">
        <a
          href="#home"
          className="font-display text-xl font-bold tracking-tight text-primary sm:text-2xl"
        >
          {personalInfo.brand}
        </a>

        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-outline-variant/20 bg-surface-container-lowest text-primary lg:hidden"
          aria-label="Toggle menu"
        >
          <span className="block space-y-1.5">
            <span className="block h-0.5 w-5 rounded-full bg-current"></span>
            <span className="block h-0.5 w-5 rounded-full bg-current"></span>
            <span className="block h-0.5 w-5 rounded-full bg-current"></span>
          </span>
        </button>

        <div className="hidden items-center gap-8 lg:flex">
          {navItems.map((item) => {
            const isActive = item.id === activeSection;

            return (
              <a
                key={item.id}
                href={item.href}
                onClick={() => handleLinkClick(item.id)}
                className={`text-sm font-medium transition-colors ${
                  isActive
                    ? "text-primary"
                    : "text-on-surface-variant hover:text-primary"
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </div>
      </div>

      {isOpen && (
        <div className="border-t border-outline-variant/10 bg-surface-container-lowest px-4 py-4 lg:hidden">
          <div className="mx-auto grid max-w-7xl gap-2">
            {navItems.map((item) => (
              <a
                key={item.id}
                href={item.href}
                onClick={() => handleLinkClick(item.id)}
                className="rounded-2xl px-4 py-3 text-sm font-medium text-on-surface-variant hover:bg-surface-container-low hover:text-primary"
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}