"use client";

import Link from "next/link";

const cls = "underline-offset-4 hover:underline focus-visible:underline";

export function Footer() {
  return (
    <footer className="mt-auto px-5 pb-10  text-center md:pb-14">
      <ul className="flex flex-wrap justify-center gap-x-7 gap-y-2 text-[0.9375rem]">
        <li>
          <Link href="/privacy-policy" className={cls}>
            Privacy Policy
          </Link>
        </li>
        <li>
          <Link href="/cookie-policy" className={cls}>
            Cookie Policy
          </Link>
        </li>
      </ul>
    </footer>
  );
}
