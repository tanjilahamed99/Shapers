"use client";

import { links, pages, ui, type PageId } from "@/content/site";

const focus =
  "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cobalt";

const GMAIL = `https://mail.google.com/mail/?view=cm&fs=1&to=${links.email}`;

// Phones: let the normal mailto: link open the mail app.
// Computers: open a Gmail compose window instead (most PCs have no mail app).
function openMail(e: React.MouseEvent<HTMLAnchorElement>) {
  const isMobile = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
  if (isMobile) return;
  e.preventDefault();
  window.open(GMAIL, "_blank", "noopener,noreferrer");
}

export function OfferPage({ id }: { id: PageId }) {
  const p = pages.find((x) => x.id === id)!;

  return (
    <main className="wrap flex-1 pb-[clamp(3.5rem,8vw,7rem)] pt-[clamp(2rem,4vw,4.5rem)]">
      <section className="reveal text-center grid gap-1.5 md:gap-2">
        <p className="text-[0.9375rem] uppercase leading-none tracking-wide md:text-[clamp(1.05rem,1.4vw,1.5rem)]">
          {p.tag ?? p.kicker}
        </p>
        <h1 className="font-display text-[clamp(1.95rem,5.4vw,3.6rem)] font-semibold leading-[1.05] tracking-[-0.015em]  md:text-[clamp(1.6rem,3.3vw,3.8rem)]">
          <span className="block sm:inline"> {p.title}</span>
        </h1>
      </section>

      {/* two separate boxes with a gap between them */}
      <div
        className="reveal mt-[clamp(1.75rem,3.4vw,3.5rem)] grid gap-5 md:grid-cols-2 md:gap-x-[clamp(1.25rem,2.6vw,3.5rem)] md:gap-y-0"
        style={{ animationDelay: "100ms" }}>
        {p.options.map((o) => {
          const mail = o.href.startsWith("mailto:");
          return (
            <article
              key={o.title}
              lang={o.lang ?? "it"}
              className="flex flex-col border border-ink bg-paper px-5 py-7 sm:px-8 md:row-span-3 
              md:grid md:grid-rows-subgrid md:px-[clamp(1.75rem,3vw,3.5rem)] md:py-[clamp(1.75rem,2.8vw,3rem)]">
              <h2 className="border-b border-ink pb-4 font-display text-[clamp(1.4rem,2.1vw,2.2rem)] font-semibold 
              leading-tight">
                {o.title}
              </h2>

              <div className="mt-6 max-w-[64ch] space-y-5 hyphens-auto text-[clamp(0.9375rem,0.5rem+0.55vw,1.1875rem)] 
              leading-[1.65]">
                {o.paragraphs.map((x) => (
                  <p key={x.slice(0, 24)}>{x}</p>
                ))}
              </div>

              <div className="pt-8 md:pt-10">
                <a
                  href={o.href}
                  onClick={mail ? openMail : undefined}
                  {...(mail
                    ? {}
                    : { target: "_blank", rel: "noopener noreferrer" })}
                  className={`flex min-h-12 w-full items-center justify-center border border-ink px-4 py-3 text-center text-[clamp(0.9375rem,0.5rem+0.55vw,1.1875rem)]  uppercase
                   leading-snug tracking-wide text-balance text-black transition-colors duration-200 hover:bg-ink hover:text-paper
                    focus-visible:bg-ink focus-visible:text-paper md:text-[clamp(0.75rem,0.85vw,0.95rem)] ${focus}`}>
                  <span className="wrap-break-word">{o.cta}</span>
                  {!mail && <span className="sr-only">{ui.newTab}</span>}
                </a>
              </div>
            </article>
          );
        })}
      </div>
    </main>
  );
}
