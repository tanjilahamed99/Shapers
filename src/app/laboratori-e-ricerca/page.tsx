import type { Metadata } from "next";
import { OfferPage } from "@/components/OfferPage";

export const metadata: Metadata = { title: "Laboratori e ricerca — Shapers" };

export default function Page() {
  return <OfferPage id="labs" />;
}
