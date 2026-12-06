import { cn } from "@/lib/utils";

/** Decorative tag-and-bolt symbol, using the exact path of the official favicon. */
export function BrandTagMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 -14 160 162"
      aria-hidden
      focusable="false"
      className={cn("pointer-events-none select-none", className)}
    >
      <path
        fill="currentColor"
        fillRule="evenodd"
        d="M16 24 Q8 28 8 40 L8 67 Q8 76 15 83 L65 133 Q76 144 87 133 L137 83 Q148 72 137 61 L87 11 Q80 4 69 7 Z M29 34 A10 10 0 1 0 49 34 A10 10 0 1 0 29 34 Z M80 25 L56 82 L79 72 L73 113 L112 56 L87 65 Z"
      />
    </svg>
  );
}
