"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { KelcisLockup } from "@/components/brand/KelcisLockup";
import { bookCall, homeNav } from "@/content/home";

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-50 border-b border-oat bg-cream">
      <div className="mx-auto flex h-14 md:h-16 max-w-[1440px] items-center justify-between px-6 md:px-12">
        <KelcisLockup />

        <nav aria-label="Primary" className="hidden lg:block">
          <ul className="flex items-center gap-7 xl:gap-9">
            {homeNav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="eyebrow text-ink transition-colors hover:text-bronze"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <Link
          href={bookCall.href}
          className="eyebrow hidden bg-ink px-5 py-2.5 text-cream transition-colors hover:bg-bronze lg:inline-block"
        >
          {bookCall.label}
        </Link>

        <button
          type="button"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-controls="site-menu"
          className="eyebrow flex items-center gap-2 lg:hidden"
        >
          <span aria-hidden="true">{open ? "×" : "+"}</span>
          {open ? "Close" : "Menu"}
        </button>
      </div>

      <div
        id="site-menu"
        className={`fixed inset-x-0 bottom-0 top-14 md:top-16 z-40 overflow-y-auto bg-ink text-cream transition-opacity duration-300 lg:hidden ${
          open ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      >
        <nav aria-label="Mobile" className="px-6 py-12">
          <ul className="flex flex-col divide-y divide-cream/10">
            {homeNav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="block py-5 font-serif text-3xl font-light hover:text-sand"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <Link
            href={bookCall.href}
            onClick={() => setOpen(false)}
            className="eyebrow mt-10 block bg-cream px-6 py-4 text-center text-ink"
          >
            {bookCall.label}
          </Link>
        </nav>
      </div>
    </header>
  );
}
