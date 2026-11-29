import type { Metadata } from "next";
import { OfferPage } from "@/components/OfferPage";

export const metadata: Metadata = { title: "Corsi d’inglese — Shapers" };

export default function Page() {
  return <OfferPage id="courses" />;
}
