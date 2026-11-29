"use client";

import { legal, type LegalId } from "@/content/site";

type Block = { k: string; t: string };

const focus =
  "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cobalt";

// "Label: text" → bold label (used in the cookie list)
function Item({ text }: { text: string }) {
  const m = text.match(/^([^:]{3,60}):\s(.+)$/);
  return m ? (
    <>
      <strong className="font-semibold text-ink">{m[1]}:</strong> {m[2]}
    </>
  ) : (
    <>{text}</>
  );
}

export function LegalPage({ doc }: { doc: LegalId }) {
  const d = legal[doc];

  // group consecutive list items; remember each heading's index for the side index
  const groups: (Block | Block[])[] = [];
  for (const b of d.blocks as Block[]) {
    const last = groups[groups.length - 1];
    if (b.k === "li" && Array.isArray(last)) last.push(b);
    else groups.push(b.k === "li" ? [b] : b);
  }
  const headings = groups
    .map((g, i) => ({ g, i }))
    .filter((x): x is { g: Block; i: number } => !Array.isArray(x.g) && x.g.k === "h");

  return (
    <main className="wrap flex-1 pb-[clamp(3.5rem,3vw,7rem)] pt-[clamp(3.5rem,3vw,8.5rem)]">
      <div className="grid gap-10 lg:grid-cols-[minmax(17rem,24rem)_minmax(0,1fr)] lg:gap-[clamp(3rem,6vw,7rem)]">
        {/* Title block – sticks beside the text on large screens */}
        <aside className="lg:sticky lg:top-8 lg:self-start">
          <h1 className="reveal font-display text-[clamp(1.9rem,2.2vw,3.4rem)] font-semibold leading-[1.20] tracking-[-0.015em]">
            {d.title}
          </h1>
          <p className="mt-4 text-sm leading-relaxed text-ink/70 md:mt-5 md:text-[0.9375rem]">
            {d.subtitle}
          </p>

          {headings.length > 1 && (
            <nav aria-label="Index" className="mt-8 hidden border-t border-ink pt-5 lg:block">
              <ol className="space-y-2.5 text-sm leading-snug">
                {headings.map(({ g, i }) => (
                  <li key={i}>
                    <a
                      href={`#sec-${i}`}
                      className={`text-ink/70 underline-offset-4 hover:text-ink hover:underline ${focus}`}
                    >
                      {g.t.replace(/^\d+\.\s*/, "").toLowerCase().replace(/^./, (c) => c.toUpperCase())}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
          )}
        </aside>

        <div
          lang="it"
          className="max-w-[56rem] space-y-5 text-[clamp(0.9375rem,0.88rem+0.2vw,1.0625rem)] leading-[1.75] text-ink/80"
        >
          {groups.map((g, i) =>
            Array.isArray(g) ? (
              <ul
                key={i}
                className={
                  g[0].t.match(/^[a-j]\)/)
                    ? "space-y-2"
                    : "list-disc space-y-2 pl-5 marker:text-ink/40"
                }
              >
                {g.map((b) => (
                  <li key={b.t.slice(0, 30)}>
                    <Item text={b.t} />
                  </li>
                ))}
              </ul>
            ) : g.k === "h" ? (
              <h2
                key={i}
                id={`sec-${i}`}
                className="!mt-12 border-t border-ink pt-5 font-display text-[clamp(1.35rem,1.5vw,1.9rem)] font-medium leading-tight tracking-[-0.01em] text-ink first:!mt-0"
              >
                {g.t}
              </h2>
            ) : g.k === "meta" ? (
              <p key={i} className="!mt-12 border-t border-ink pt-5 text-[12px] text-ink">
                {g.t}
              </p>
            ) : (
              <p key={i}>{g.t}</p>
            ),
          )}
        </div>
      </div>
    </main>
  );
}
