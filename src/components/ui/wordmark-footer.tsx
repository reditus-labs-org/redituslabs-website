"use client";

import * as React from "react";
import { Plus } from "lucide-react";
import { cn } from "@/lib/utils";

// At least 44 px tall wherever a finger taps it.
const tap =
  "max-md:inline-flex max-md:min-h-11 max-md:items-center pointer-coarse:inline-flex pointer-coarse:min-h-11 pointer-coarse:items-center";

const displayFont = "var(--font-display, Manrope, Arial, sans-serif)";

export type FooterColumn = {
  title: string;
  links: { label: string; href: string }[];
};

export interface WordmarkFooterProps extends React.HTMLAttributes<HTMLElement> {
  /** Root element tag ('footer' by default, or 'div' when placed inside a section above the main footer). */
  as?: "footer" | "div";
  /** The product name: the wordmark top left and the large name at the bottom. */
  name: string;
  /** Optional emblem rendered beside the top-left wordmark. */
  brandMark?: React.ReactNode;
  /** The name in the © line. */
  legalName?: string;
  year?: number;
  description?: string;
  email?: string;
  /** A short status line next to the accent indicator dot. */
  status?: string;
  /** What screen readers call the footer navigation. */
  navLabel?: string;
  columns: FooterColumn[];
  /** A small link at the end of the bottom line. */
  credit?: { label: string; href: string };
}

/**
 * Wordmark footer with collapsible mobile link groups and a large background wordmark,
 * wired to Reditus Labs theme tokens (`--background`, `--foreground`, `--primary`, `--muted-foreground`).
 */
export function WordmarkFooter({
  as = "footer",
  name,
  brandMark,
  legalName,
  year,
  description,
  email,
  status,
  navLabel = "Footer",
  columns,
  credit,
  className,
  ...props
}: WordmarkFooterProps) {
  const Root = as;
  const hasMetaRow = year !== undefined || Boolean(email) || Boolean(credit);

  return (
    <Root
      className={cn(
        "relative overflow-hidden bg-background text-foreground text-left @container",
        className,
      )}
      {...props}
    >
      <div className="mx-auto grid w-full max-w-[1200px] gap-12 px-6 pt-16 pb-10 max-md:gap-6 max-md:pt-12 max-md:pb-6 md:grid-cols-12 md:px-10">
        <div className="md:col-span-5">
          <div className="inline-flex items-center gap-3">
            {brandMark}
            <span
              className="block text-[25px] leading-none tracking-[-0.03em] font-semibold"
              style={{ fontFamily: displayFont }}
            >
              {name}
            </span>
          </div>
          {description && (
            <p className="mt-4 max-w-[320px] text-[14px] leading-[22px] text-muted-foreground">
              {description}
            </p>
          )}
          {status && (
            <p className="mt-6 inline-flex items-center gap-2 text-[13px] text-muted-foreground">
              <span
                className="size-2 rounded-full bg-[var(--orange,#ff581b)]"
                aria-hidden="true"
              />
              {status}
            </p>
          )}
        </div>

        <nav
          aria-label={navLabel}
          className="grid grid-cols-2 gap-8 max-md:hidden md:col-span-6 md:col-start-7 lg:grid-cols-3"
        >
          {columns.map((col) => (
            <div key={col.title}>
              <p className="font-mono text-[11px] tracking-[0.14em] text-muted-foreground/85 uppercase">
                {col.title}
              </p>
              <ul className="mt-4 grid gap-2.5 pointer-coarse:mt-2 pointer-coarse:gap-0">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className={cn(
                        "text-[14px] text-muted-foreground transition-colors hover:text-foreground",
                        tap,
                      )}
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>

        {/* Phones: each column folds away; tap a heading to open it */}
        <nav aria-label={navLabel} className="-mx-4 grid gap-1 md:hidden">
          {columns.map((col) => (
            <details
              key={col.title}
              className="group rounded-2xl border border-white/10 open:bg-foreground/[0.04]"
            >
              <summary className="flex h-14 cursor-pointer list-none items-center justify-between px-4 [&::-webkit-details-marker]:hidden">
                <span className="font-mono text-[12px] tracking-[0.14em] text-muted-foreground uppercase">
                  {col.title}
                </span>
                <Plus
                  className="size-4 text-muted-foreground/85 transition-transform duration-300 group-open:rotate-45 motion-reduce:transition-none"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
              </summary>
              <ul className="px-4 pb-3">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="block py-3 text-[15px] text-muted-foreground hover:text-foreground"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </details>
          ))}
        </nav>
      </div>

      {hasMetaRow && (
        <div className="mx-auto flex w-full max-w-[1200px] flex-col gap-2 border-t border-white/12 px-6 pt-6 pb-6 text-[13px] text-muted-foreground/85 sm:flex-row sm:items-center sm:gap-6 md:px-10">
          {year !== undefined && (
            <p className="font-mono tabular-nums">
              © {year} {legalName ?? name}
            </p>
          )}
          {email && (
            <a href={`mailto:${email}`} className={cn("hover:text-foreground", tap)}>
              {email}
            </a>
          )}
          {credit && (
            <a
              href={credit.href}
              className={cn("hover:text-foreground sm:ml-auto", tap)}
            >
              {credit.label}
            </a>
          )}
        </div>
      )}

      {/* The brand name, set large and fading smoothly into the dark teal floor */}
      <p
        aria-hidden="true"
        className="pointer-events-none -mb-[0.16em] text-center text-[clamp(38px,15.2cqw,205px)] leading-[0.92] tracking-[-0.05em] text-transparent select-none [background-clip:text] [-webkit-background-clip:text] [background-image:linear-gradient(to_bottom,color-mix(in_oklab,var(--color-primary)_26%,transparent),transparent_88%)]"
        style={{ fontFamily: displayFont, fontWeight: 600 }}
      >
        {name}
      </p>
    </Root>
  );
}

export default WordmarkFooter;
