"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

export default function Header() {
  const [activeHash, setActiveHash] = useState("");

  useEffect(() => {
    const handleScroll = () => {
      const sections = ["projects", "experience", "about", "contact"];
      let current = "";
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= 100 && rect.bottom >= 100) {
            current = section;
            break;
          }
        }
      }
      setActiveHash(`#${current}`);
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll(); // Initial check
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const links = [
    { href: "#projects", label: "Projects" },
    { href: "#experience", label: "Experience" },
    { href: "#about", label: "About" },
    { href: "#contact", label: "Contact" },
  ];

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const id = href.substring(1);
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  return (
    <header className="fixed top-0 w-full z-50 bg-surface/30 backdrop-blur-xl border-b border-white/5 shadow-[0_0_20px_rgba(173,198,255,0.1)]">
      <nav className="flex justify-between items-center max-w-container-max mx-auto px-margin-safe py-4">
        <Link href="/" className="font-display-lg text-headline-md tracking-tighter text-primary">
          KW
        </Link>
        <div className="hidden md:flex items-center gap-8 font-body-md text-body-md">
          {links.map((link) => {
            const isActive = activeHash === link.href;
            return (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
                className={`transition-colors duration-300 ${
                  isActive
                    ? "text-primary border-b-2 border-primary pb-1 drop-shadow-[0_0_8px_rgba(173,198,255,0.8)]"
                    : "text-on-surface-variant hover:text-on-surface"
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </div>
        <div className="flex items-center gap-4">
          <button className="hidden md:flex material-symbols-outlined text-on-surface-variant hover:text-primary transition-colors">
            terminal
          </button>
          <button className="material-symbols-outlined text-on-surface-variant hover:text-primary transition-colors">
            dark_mode
          </button>
          <a
            className="px-6 py-2 bg-primary/10 border border-primary/20 text-primary rounded-full hover:bg-primary/20 transition-all font-label-mono text-label-mono"
            href="/resume/Ketan_Wachkar.pdf"
            download="Ketan_Wachkar.pdf"
          >
            Resume
          </a>
        </div>
      </nav>
    </header>
  );
}
