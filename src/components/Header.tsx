"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Logo } from "./Logo";
import { links, ui } from "@/content/site";
import "./header.css";

const focus =
  "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cobalt";

const IconInstagram = () => (
  <svg className="social-svg" viewBox="0 0 24 24" aria-hidden="true">
    <rect
      x="2.9"
      y="2.9"
      width="18.2"
      height="18.2"
      rx="5.4"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
    />
    <circle
      cx="12"
      cy="12"
      r="4.3"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
    />
    <circle cx="17.5" cy="6.5" r="1.15" fill="currentColor" stroke="none" />
  </svg>
);

const IconFacebook = () => (
  <svg className="social-svg" viewBox="0 0 24 24" aria-hidden="true">
    <circle
      cx="12"
      cy="12"
      r="9.2"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
    />
    <path
      fill="currentColor"
      stroke="none"
      d="M13.5 21.2V13h2.7l.45-2.9H13.5V9c0-.8.4-1.2 1.4-1.2h1.5V5.5c-.4-.1-1.2-.2-2.2-.2-2.3 0-3.4 1.4-3.4 3.6v1.2H8.4V13h2.4v8.2z"
    />
  </svg>
);

const IconWhatsApp = () => (
  <svg className="social-svg" viewBox="0 0 24 24" aria-hidden="true">
    <path
      d="M7.9 20A9 9 0 1 0 4 16.1L2.2 21.8Z"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinejoin="round"
    />
    <path
      fill="currentColor"
      stroke="none"
      transform="translate(6.3 5.9) scale(.5)"
      d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"
    />
  </svg>
);

export function Header() {
  const home = usePathname() === "/";

  return (
    <header className="sticky top-0 z-40 border-b border-ink bg-paper">
      <a
        href="#content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-2 focus:z-50 focus:bg-ink focus:px-3 focus:py-2 focus:text-sm focus:text-paper">
        {ui.skip}
      </a>
      <div
        className={`wrap grid grid-cols-[1fr_auto] content-center items-center gap-x-4 gap-y-3 py-[clamp(1.25rem,2.8vw,3rem)] md:grid-cols-[1fr_auto_1fr] md:gap-x-8 
         min-h-[28vh]
        }`}>
        <Link
          href="/"
          aria-label="Shapers"
          className={`order-1 md:order-1 justify-self-start outline-offset-8 ${focus}`}>
          <Logo />
        </Link>

        <div className="order-3 col-span-2 text-center md:order-2 md:col-span-1">
          <p className="font-display text-[clamp(1.7rem,7.2vw,2.5rem)] font-bold uppercase leading-none tracking-[0.005em] md:text-[clamp(1.9rem,3.5vw,4rem)]">
            {ui.construction}
          </p>
          <p
            className="mt-[calc(0.625rem_-_0.2em)] md:mt-[calc(1rem_-_0.2em)]
    text-[0.9375rem] leading-[1.4] tracking-wide
    md:text-[clamp(1.05rem,1.5vw,1.5rem)] uppercase text-[#E60000]">
            {ui.constructionSub}
          </p>
        </div>

        <div className="order-2 justify-self-end md:order-3">
          <div
            className="social-links"
            role="group"
            aria-label="Social media and contact links">
            <a
              href={links.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="social-icon-link"
              aria-label="Instagram">
              <IconInstagram />
            </a>
            <a
              href={links.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="social-icon-link"
              aria-label="Facebook">
              <IconFacebook />
            </a>
            <a
              href={links.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="social-icon-link"
              aria-label={`WhatsApp ${links.whatsappDisplay}`}>
              <IconWhatsApp />
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
