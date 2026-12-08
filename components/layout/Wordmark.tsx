import Link from "next/link";
import { site } from "@/config/site";
import { LogoMark } from "./LogoMark";

export function Wordmark({ className = "", onClick }: { className?: string; onClick?: () => void }) {
  return (
    <Link
      href="/"
      onClick={onClick}
      className={`inline-flex min-h-11 items-center gap-2.5 font-display text-base font-semibold tracking-[0.18em] whitespace-nowrap uppercase sm:gap-3 sm:text-lg sm:tracking-[0.24em] ${className}`}
    >
      {/* Lift so the peak's optical centre meets the cap-height centre, not the line box. */}
      <LogoMark className="h-7 w-auto shrink-0 -translate-y-[7%] sm:h-8" />
      {site.name}
    </Link>
  );
}
