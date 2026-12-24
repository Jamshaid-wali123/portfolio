"use client";

import { useEffect, useState } from "react";
import { LuMenu, LuX } from "react-icons/lu";
import { profile } from "@/data/portfolio";

const links = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "education", label: "Education" },
  { id: "services", label: "Services" },
  { id: "contact", label: "Contact" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-40% 0px -55% 0px" },
    );
    ["top", ...links.map((l) => l.id)].forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  return (
    <header
      className="fixed inset-x-0 top-0 z-30 border-b border-line/70 bg-night/85 backdrop-blur-md"
      onKeyDown={(e) => e.key === "Escape" && setOpen(false)}
    >
      <div aria-hidden className="progress absolute inset-x-0 top-0 h-0.5 bg-gradient-accent" />
      <div className="mx-auto flex h-18 max-w-6xl items-center justify-between px-5 sm:px-8 2xl:max-w-7xl">
        <a href="#top" className="flex items-center gap-3 text-lg font-bold tracking-tight">
          <span
            aria-hidden
            className="grid size-10 place-items-center rounded-xl border border-line bg-panel font-mono text-sm text-mint"
          >
            JW
          </span>
          {profile.shortName}
        </a>

        <nav aria-label="Main" className="hidden items-center gap-7 lg:flex">
          {links.map((l) => (
            <a
              key={l.id}
              href={`#${l.id}`}
              aria-current={active === l.id ? "location" : undefined}
              className={`border-b-2 py-1 transition-colors hover:text-frost ${
                active === l.id ? "border-mint text-frost" : "border-transparent text-haze"
              }`}
            >
              {l.label}
            </a>
          ))}
          <a
            href={profile.cv}
            download
            className="rounded-full border border-line bg-panel px-5 py-2.5 font-medium transition-colors hover:border-mint/60"
          >
            Download CV
          </a>
        </nav>

        <button
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen(!open)}
          className="-mr-2 grid size-11 place-items-center text-2xl lg:hidden"
        >
          {open ? <LuX /> : <LuMenu />}
        </button>
      </div>

      <nav
        id="mobile-menu"
        aria-label="Mobile"
        hidden={!open}
        className="max-h-[calc(100dvh-4.5rem)] overflow-y-auto overscroll-contain border-t border-line bg-night px-5 pb-6 sm:px-8 lg:hidden"
      >
        {links.map((l) => (
          <a
            key={l.id}
            href={`#${l.id}`}
            onClick={() => setOpen(false)}
            className="block border-b border-line py-3.5 text-lg"
          >
            {l.label}
          </a>
        ))}
        <a href={profile.cv} download className="block pt-4 text-lg font-medium text-mint">
          Download CV
        </a>
      </nav>
    </header>
  );
}
