/**
 * DemoNotice: says on every page that Consoless is a demo today. It is plain
 * text, not a live region, so screen readers read it in page order. Remove it
 * once prompts make real games.
 */

import { Info } from "lucide-react";
import { cn } from "@/lib/cn";

export const DEMO_NOTICE =
  "This is a demo. Prompts do not make real games yet, games cannot be played yet, and nothing is published to a public link.";

export default function DemoNotice({ className }: { className?: string }) {
  return (
    <p
      data-testid="demo-notice"
      className={cn(
        "flex items-start gap-3 rounded-md bg-accent-subtle p-3 text-body-sm text-text-primary",
        className,
      )}
    >
      <Info aria-hidden className="h-5 w-5 shrink-0 text-accent-text" />
      <span>{DEMO_NOTICE}</span>
    </p>
  );
}
