import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";

export const metadata: Metadata = { title: "Cookie Policy — Shapers" };

export default function Page() {
  return <LegalPage doc="cookie" />;
}
