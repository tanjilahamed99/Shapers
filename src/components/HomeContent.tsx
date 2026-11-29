"use client";

import Link from "next/link";
import { pages, ui } from "@/content/site";

const focus =
  "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cobalt";

export function HomeContent() {
  const [line1, line2] = ui.heroLines;

  return (
    <main className="wrap flex-1 pb-[clamp(1.5rem,2vw,4.5rem)] md:pb-[clamp(3.5rem,3vw,7rem)] md:pt-[clamp(3.5rem,3vw,8.5rem)] pt-[clamp(1.5rem,2vw,4.5rem)]">
      {/* tight inside the block (green), generous above and below it (red) */}
      <section className="reveal text-center grid gap-1.5 md:gap-2">
        <p className="text-[0.9375rem] uppercase leading-none tracking-wide md:text-[clamp(1.05rem,1.4vw,1.5rem)]">
          {ui.eyebrow}
        </p>
        <h1 className="font-display text-[clamp(1.95rem,5.4vw,3.6rem)] font-semibold leading-[1.05] tracking-[-0.015em]  md:text-[clamp(1.6rem,3.3vw,3.8rem)]">
          <span className="block sm:inline">{line1}</span>{" "}
          <span className="block sm:inline">{line2}</span>
        </h1>
        <p className="mx-auto max-w-150 text-[0.9375rem] leading-snug  md:text-[clamp(1rem,1.15vw,1.25rem)]">
          {ui.heroText}
        </p>
      </section>

      <div className="md:mt-[clamp(3.5rem,3vw,8.5rem)] mt-[clamp(1.5rem,3vw,8.5rem)] grid gap-4 md:grid-cols-3 md:gap-[clamp(1rem,2.2vw,3rem)]">
        {pages.map((p, i) => (
          <Link
            key={p.id}
            href={`/${p.slug}`}
            style={{ animationDelay: `${120 + i * 100}ms` }}
            className={`
              
              reveal relative flex min-h-42 flex-col items-center justify-center border
             border-ink bg-paper px-5 py-9 text-center text-ink transition-colors duration-300 hover:bg-ink
              hover:text-paper focus-visible:bg-ink focus-visible:text-paper md:min-h-[clamp(12rem,15vw,19rem)]
              ${p.tag ? "pt-16 md:pt-9" : ""} ${focus}`}>
            {p.tag && (
              <span className="absolute inset-x-0 top-0 flex h-10 items-center justify-center bg-ink px-3 text-sm uppercase text-paper md:h-[clamp(2.5rem,3vw,3.5rem)] md:text-[clamp(0.9rem,1vw,1.1rem)]">
                {p.tag}
              </span>
            )}
            <div className="flex flex-col items-center gap-1.5 md:gap-2">
              <span className="font-display text-[clamp(1.55rem,2.4vw,2.6rem)] font-semibold leading-tight">
                {p.title}
              </span>
              <span
                className="border-b border-current pb-0.5 uppercase 
             text-[0.9375rem] leading-none tracking-wide md:text-[clamp(1.05rem,1.4vw,1.5rem)]">
                {p.cardCta}
              </span>
            </div>
          </Link>
        ))}
      </div>
    </main>
  );
}
