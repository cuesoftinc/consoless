import type { Metadata } from "next";
import { env } from "@/config/env";
import ArcadeView from "./ArcadeView";

export const metadata: Metadata = {
  title: "Arcade",
  description: "Sample games in the Consoless demo. They cannot be played yet.",
};

export default async function ArcadePage({
  searchParams,
}: {
  searchParams: Promise<{ fail?: string }>;
}) {
  const { fail } = await searchParams;
  // `?fail=1` drives the error state, in TEST_MODE only.
  return <ArcadeView fail={env.testMode && fail === "1"} />;
}
