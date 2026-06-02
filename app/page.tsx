import type { ReactNode } from "react";
import Image from "next/image";
import { GalaxyBackground } from "./galaxy-background";
import { SiteNav } from "./site-nav";

const roadmapPhases = [
  {
    num: "0",
    label: "Phase 0",
    title: "Foundation",
    status: "Now - TBA",
    active: true,
    items: [
      "Spreading awareness, branding, implementation of artistic vision",
      "Building a website",
      "Growing our community the right way (that's you!)",
      "Whitelist campaigns and Giveaways",
    ],
    goal: "Strong foundation and genuine connections.",
  },
  {
    num: "1",
    label: "Phase 1",
    title: "Mint Launch",
    status: "TBA",
    items: [
      "Launchpad, mint price, and mint date will be announced when that time comes",
      "Fair and transparent mint",
      "Immediate secondary trading",
      "Big marketing push",
    ],
    goal: "Successful launch with happy holders and solid floor.",
  },
  {
    num: "2",
    label: "Phase 2",
    title: "Utility",
    status: "Upcoming",
    items: [
      "Exclusive content & art unlocks",
      "Merch (apparel, prints, etc.)",
      "Staking",
      "Secondary market revenue share for staking",
      "$BASC rewards for staking",
    ],
    goal: "Deliver real utility worth not fading.",
  },
  {
    num: "3",
    label: "Phase 3",
    title: "Expansion & Legacy",
    status: "Future",
    items: [
      "Potential $BASC token integration into the FADE ecosystem (governance + utility)",
      "Branded and trademarked",
      "Full DAO governance (you help steer the ship)",
    ],
    goal: "Build The FADE Collective into a respected, lasting project on Solana.",
  },
];

function SectionLabel({ children }: { children: ReactNode }) {
  return (
    <div className="mb-4 flex items-center gap-3 text-[10px] uppercase tracking-[0.3em] text-fade-orange before:inline-block before:h-px before:w-6 before:bg-fade-orange before:content-['']">
      {children}
    </div>
  );
}

function SectionTitle({ children }: { children: ReactNode }) {
  return (
    <h2 className="mb-12 font-display text-[clamp(32px,5vw,60px)] font-extrabold uppercase leading-[1.05] tracking-[0.05em] text-fade-text max-sm:mb-8">
      {children}
    </h2>
  );
}

export default function Home() {
  const currentYear = new Date().getFullYear();

  return (
    <div className="relative isolate flex min-h-screen flex-col items-center justify-center overflow-hidden font-sans">
      <GalaxyBackground />
      <SiteNav />

      <section className="relative z-[1] w-full px-6 pt-24 md:px-10 lg:px-[72px]">
        <div className="relative mx-auto max-w-[1500px] overflow-hidden">
          <div
            className="pointer-events-none absolute -inset-[35%] z-0 blur-[22px]"
            style={{
              background:
                "radial-gradient(ellipse at top, rgba(249, 115, 22, 0.34), transparent 34%), radial-gradient(ellipse at right, rgba(168, 200, 0, 0.24), transparent 32%), radial-gradient(ellipse at bottom, rgba(249, 115, 22, 0.24), transparent 34%), radial-gradient(ellipse at left, rgba(168, 200, 0, 0.22), transparent 32%)",
            }}
          />
          <Image
            src="/fade_x_bg.jpeg"
            alt="FADE X artwork"
            width={1500}
            height={500}
            className="relative z-[1] h-auto w-full object-cover"
            priority
          />
          <div className="pointer-events-none absolute inset-0 z-[2] shadow-[inset_0_42px_58px_rgba(249,115,22,0.16),inset_-42px_0_58px_rgba(168,200,0,0.12),inset_0_-42px_58px_rgba(249,115,22,0.13),inset_42px_0_58px_rgba(168,200,0,0.1)]" />
        </div>
      </section>

      <section
        id="about"
        className="relative z-[1] w-full border-t border-fade-border px-6 py-16 md:px-10 md:py-20 lg:px-[72px] lg:py-[100px]"
      >
        <div className="grid items-center gap-9 md:grid-cols-2 md:gap-12 lg:gap-20">
          <div>
            <SectionLabel>About</SectionLabel>
            <SectionTitle>
              What Is{" "}
              <span className="text-transparent [-webkit-text-stroke:1.5px_var(--fade-lime)]">
                FADE
              </span>
            </SectionTitle>
            <div className="space-y-[18px] text-[15px] font-light leading-[1.85] text-[#8090a8]">
              <p>
                The FADE Collective is building a{" "}
                <span className="font-medium text-fade-text">
                  limited collection of 2,222 pieces on Solana
                </span>{" "}
                where digital art meets community driven culture.
              </p>
              <p>
                The Collective&apos;s mission is to bring together collectors,
                degens, and visionaries who are ready to{" "}
                <span className="font-medium text-fade-text">fade limits</span>.
                We move with intention, build with purpose, and grow together.
              </p>
            </div>
          </div>

          <div className="relative border border-fade-border bg-white/[0.02] p-7 before:absolute before:left-0 before:top-0 before:h-[60px] before:w-[3px] before:bg-fade-orange before:content-[''] md:p-10">
            {/*<div className="mb-3 font-display text-[52px] font-extrabold leading-none tracking-[-0.02em] text-fade-orange opacity-15 md:text-7xl">
            </div>*/}
            <div className="mb-2 text-[11px] uppercase tracking-[0.2em] text-fade-muted">
              Collection
            </div>
            <div className="font-display text-[22px] font-bold tracking-[0.04em] text-fade-text">
              2,222 Pieces
              <br />
              on Solana
            </div>
          </div>
        </div>
      </section>

      <section
        id="team"
        className="relative z-[1] w-full border-t border-fade-border bg-fade-bg-2 px-6 py-16 md:px-10 md:py-20 lg:px-[72px] lg:py-[100px]"
      >
        <SectionLabel>The Team</SectionLabel>
        <SectionTitle>
          <span className="text-transparent [-webkit-text-stroke:1.5px_var(--fade-lime)]">
            The
          </span>{" "}
          Founder
        </SectionTitle>

        <div className="grid items-start gap-9 md:grid-cols-[240px_1fr] md:gap-12 lg:grid-cols-[280px_1fr] lg:gap-[72px]">
          <div className="relative mx-auto w-full max-w-[220px] md:mx-0 md:max-w-[230px] lg:max-w-[240px]">
            <Image
              src="/faded_pfp.jpg"
              alt="iFaded"
              width={400}
              height={400}
              className="block aspect-square w-full border border-fade-border bg-[#0d1018] object-cover"
            />
            <div className="pointer-events-none absolute -bottom-2 -right-2 h-[calc(100%-16px)] w-[calc(100%-16px)] border border-fade-orange/20 md:-bottom-3 md:-right-3 md:h-[calc(100%-24px)] md:w-[calc(100%-24px)]" />
          </div>

          <div>
            <div className="mb-5 inline-flex items-center gap-2 border border-fade-lime/20 bg-fade-lime/[0.08] px-3.5 py-1 text-[10px] uppercase tracking-[0.18em] text-fade-lime">
              Founder
            </div>
            <h3 className="mb-4 font-display text-[clamp(28px,10vw,44px)] font-extrabold uppercase leading-none tracking-[0.05em] text-fade-text md:mb-6 md:text-[clamp(32px,4vw,56px)]">
              <span className="text-transparent [-webkit-text-stroke:1.5px_var(--fade-orange)]">
                i
              </span>
              Faded
            </h3>
            <p className="mb-8 max-w-[520px] text-sm font-light leading-[1.85] text-[#8090a8] md:text-[15px]">
              iFaded is the vision behind The FADE Collective and an OG in the
              Solana ecosystem. He is building the project from the ground up
              with a focus on art, community, culture, transparency, and real
              value for holders.
            </p>

            <a
              href="https://x.com/toobelligerent"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 border border-[#1a2030] px-[18px] py-2.5 text-[11px] uppercase tracking-[0.12em] text-fade-muted transition-colors hover:border-fade-orange hover:text-fade-orange max-sm:w-full"
            >
              <svg className="h-3.5 w-3.5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.744l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
              </svg>
              @founder
            </a>
          </div>
        </div>
      </section>

      <section
        id="roadmap"
        className="relative z-[1] w-full border-t border-fade-border px-6 py-16 md:px-10 md:py-20 lg:px-[72px] lg:py-[100px]"
      >
        <SectionLabel>Roadmap</SectionLabel>
        <SectionTitle>
          The{" "}
          <span className="text-transparent [-webkit-text-stroke:1.5px_var(--fade-lime)]">
            Plan
          </span>
        </SectionTitle>

        <div className="grid gap-px border border-fade-border bg-fade-border md:grid-cols-2 lg:grid-cols-4">
          {roadmapPhases.map((phase) => (
            <div
              className="bg-fade-bg px-6 py-7 transition-colors hover:bg-fade-orange/[0.03] md:px-7 md:py-9"
              key={phase.label}
            >
              <div className="mb-3.5 font-display text-5xl font-extrabold leading-none text-fade-orange opacity-10 md:text-6xl">
                {phase.num}
              </div>
              <div className="mb-1.5 text-[10px] uppercase tracking-[0.2em] text-fade-orange">
                {phase.label}
              </div>
              <div className="mb-4 font-display text-[17px] font-bold uppercase tracking-[0.04em] text-fade-text">
                {phase.title}
              </div>
              <span
                className={`mb-5 inline-block border px-2.5 py-[3px] text-[9px] uppercase tracking-[0.15em] ${
                  phase.active
                    ? "border-fade-lime/25 bg-fade-lime/10 text-fade-lime"
                    : "border-white/[0.08] bg-white/[0.04] text-fade-muted"
                }`}
              >
                {phase.status}
              </span>
              <ul className="flex list-none flex-col gap-2.5 p-0">
                {phase.items.map((item) => (
                  <li
                    className="relative pl-3.5 text-[13px] font-light leading-normal text-[#6b7a90] before:absolute before:left-0 before:text-fade-orange before:opacity-50 before:content-['>']"
                    key={item}
                  >
                    {item}
                  </li>
                ))}
              </ul>
              <div className="mt-5 border-t border-fade-border pt-4 text-xs text-fade-muted">
                <strong className="mb-1 block text-[9px] font-semibold uppercase tracking-[0.18em] text-fade-lime">
                  Goal
                </strong>
                {phase.goal}
              </div>
            </div>
          ))}
        </div>

        <p className="mt-8 max-w-[760px] text-sm font-light leading-[1.75] text-[#8090a8]">
          We move together. This roadmap will evolve based on community
          feedback and market conditions, with transparent updates, delays, and
          wins along the way.
        </p>
      </section>

      <footer className="relative z-[1] flex w-full flex-wrap items-center justify-between gap-5 border-t border-fade-border px-6 py-7 md:px-10 lg:px-[72px]">
        <div className="flex items-end gap-2.5">
          <Image
            src="/fade-logo.png"
            alt="FADE"
            width={26}
            height={26}
            className="h-[26px] w-[26px] object-contain opacity-70"
          />
          <span className="pb-0.5 font-display text-[11px] font-extrabold uppercase leading-none tracking-[0.18em] text-fade-muted">
            FADE Collective
          </span>
        </div>

        <span className="text-[10px] uppercase tracking-[0.1em] text-white/[0.08] max-sm:order-3 md:text-[11px]">
          Made with love by FADE Collective - {currentYear}
        </span>

        <ul className="flex list-none flex-wrap gap-4 p-0 md:gap-6">
          <li>
            <a className="text-[11px] uppercase tracking-[0.1em] text-fade-muted transition-colors hover:text-fade-orange" href="#about">
              About
            </a>
          </li>
          <li>
            <a className="text-[11px] uppercase tracking-[0.1em] text-fade-muted transition-colors hover:text-fade-orange" href="#roadmap">
              Roadmap
            </a>
          </li>
          <li>
            <a className="text-[11px] uppercase tracking-[0.1em] text-fade-muted transition-colors hover:text-fade-orange" href="#team">
              Team
            </a>
          </li>
          <li>
            <a
              href="https://x.com/thefadeco"
              target="_blank"
              rel="noreferrer"
              aria-label="FADE Collective on X"
              className="inline-flex h-6 w-6 items-center justify-center text-fade-muted transition-colors hover:text-fade-orange"
            >
              <svg className="h-[15px] w-[15px] fill-current" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.744l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
              </svg>
            </a>
          </li>
          <li>
            <a
              href="#"
              target="_blank"
              rel="noreferrer"
              aria-label="FADE Collective Discord"
              className="inline-flex h-6 w-6 items-center justify-center text-fade-muted transition-colors hover:text-fade-orange"
            >
              <svg className="h-[15px] w-[15px] fill-current" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057.1 18.08.114 18.1.135 18.11a19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994a.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128c.126-.094.25-.192.372-.292a.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03z" />
              </svg>
            </a>
          </li>
        </ul>
      </footer>
    </div>
  );
}
