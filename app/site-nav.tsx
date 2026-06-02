"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

const navLinks = [
  { href: "#about", label: "About" },
  { href: "#roadmap", label: "Roadmap" },
  { href: "#team", label: "Team" },
];

export function SiteNav() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  return (
    <>
      <nav className="fixed left-0 right-0 top-0 z-[200] flex items-center justify-between border-b border-white/[0.04] bg-[#040508]/90 px-6 py-[18px] backdrop-blur-[14px] md:px-10 lg:px-[72px]">
        <a
          href="#"
          className="relative z-[201] flex items-end gap-3"
          aria-label="FADE Collective home"
          onClick={() => setIsOpen(false)}
        >
          <Image
            src="/fade-logo.png"
            alt=""
            width={38}
            height={38}
            className="h-[38px] w-[38px] object-contain"
            priority
          />
          <span className="pb-0.5 font-display text-xs font-extrabold uppercase leading-none tracking-[0.14em] text-[#f0f0f0] md:text-sm">
            FADE Collective
          </span>
        </a>

        <ul className="hidden list-none items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="text-[11px] font-normal uppercase tracking-[0.12em] text-[#5a6070] transition-colors hover:text-[#f97316]"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <button
          type="button"
          className="relative z-[201] flex flex-col gap-[5px] p-1 md:hidden"
          aria-label={isOpen ? "Close menu" : "Open menu"}
          aria-expanded={isOpen}
          onClick={() => setIsOpen((open) => !open)}
        >
          <span
            className={`block h-0.5 w-6 origin-center bg-[#f0f0f0] transition duration-300 ${
              isOpen ? "translate-y-[7px] rotate-45" : ""
            }`}
          />
          <span
            className={`block h-0.5 w-6 origin-center bg-[#f0f0f0] transition duration-300 ${
              isOpen ? "scale-x-0 opacity-0" : ""
            }`}
          />
          <span
            className={`block h-0.5 w-6 origin-center bg-[#f0f0f0] transition duration-300 ${
              isOpen ? "-translate-y-[7px] -rotate-45" : ""
            }`}
          />
        </button>
      </nav>

      <div
        className={`fixed inset-0 z-[199] flex flex-col items-center justify-center gap-10 bg-[#040508]/[0.98] transition-opacity duration-200 md:hidden ${
          isOpen ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
        aria-hidden={!isOpen}
      >
        {navLinks.map((link) => (
          <a
            key={link.href}
            href={link.href}
            className="font-display text-[32px] font-extrabold uppercase tracking-[0.1em] text-[#f0f0f0] transition-colors hover:text-[#f97316]"
            onClick={() => setIsOpen(false)}
          >
            {link.label}
          </a>
        ))}
      </div>
    </>
  );
}
