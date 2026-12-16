/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import type { Locale } from "@/i18n/config";
import { href } from "@/lib/href";

export function Logo({ locale, onDark = false, className = "" }: { locale: Locale; onDark?: boolean; className?: string }) {
  return (
    <Link href={href(locale, "/")} className={`inline-flex shrink-0 items-center ${className}`} aria-label="DZign Studio">
      <img
        src={onDark ? "/images/brand/dzign-logo-blanc.png" : "/images/brand/dzign-logo.png"}
        alt="DZign Studio"
        width={360}
        height={242}
        className="h-12 w-auto sm:h-14"
      />
    </Link>
  );
}
