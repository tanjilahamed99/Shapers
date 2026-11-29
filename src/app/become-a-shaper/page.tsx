import type { Metadata } from "next";
import { OfferPage } from "@/components/OfferPage";

export const metadata: Metadata = { title: "Become a shaper — Shapers" };

export default function Page() {
  return <OfferPage id="teachers" />;
}
