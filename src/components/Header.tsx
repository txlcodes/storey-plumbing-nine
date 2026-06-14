"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Phone, Menu, X, MapPin } from "lucide-react";
import { nav, site } from "@/lib/site";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  return (
    <header className="fixed top-0 inset-x-0 z-50">
      {/* Utility bar */}
      <div className="hidden md:block bg-cobalt-950 text-white/80 text-[12.5px]">
        <div className="container-x flex items-center justify-between h-9">
          <div className="flex items-center gap-2">
            <MapPin className="h-3.5 w-3.5 text-amber-400" />
            <span className="tracking-wide">{site.address}</span>
          </div>
          <div className="flex items-center gap-5 tracking-wide">
            <span className="text-amber-400 font-semibold">Senior &amp; Military Discounts</span>
            <span className="h-3 w-px bg-white/20" />
            <span>{site.hours}</span>
          </div>
        </div>
      </div>

      {/* Main bar */}
      <div
        className={`transition-all duration-300 ${
          scrolled
            ? "bg-white/95 backdrop-blur shadow-[0_2px_20px_-8px_rgba(26,34,54,0.2)] py-2"
            : "bg-white py-3"
        }`}
      >
        <div className="container-x flex items-center justify-between">
          <a href="#top" className="shrink-0">
            <Image
              src="/images/logo.png"
              alt="Storey Plumbing — If I can't fix it, it can't be fixed!"
              width={170}
              height={82}
              className="h-12 w-auto md:h-14"
              priority
            />
          </a>

          <nav className="hidden lg:flex items-center gap-8">
            {nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-[14px] font-semibold text-ink/75 hover:text-cobalt-600 transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-4">
            <a
              href={site.phoneHref}
              className="hidden md:inline-flex items-center gap-2 bg-grad px-5 py-3 text-sm font-bold tracking-wide text-white rounded-full transition-all hover:brightness-110 hover:-translate-y-0.5"
            >
              <Phone className="h-4 w-4" />
              {site.phone}
            </a>
            <button
              aria-label="Toggle menu"
              onClick={() => setOpen((v) => !v)}
              className="lg:hidden grid place-items-center h-10 w-10 text-ink"
            >
              {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        className={`lg:hidden fixed inset-x-0 top-[64px] bottom-0 bg-white transition-all duration-300 ${
          open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      >
        <nav className="container-x flex flex-col pt-4">
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="text-ink text-lg font-display py-3.5 border-b border-sand-200"
            >
              {item.label}
            </a>
          ))}
          <a
            href={site.phoneHref}
            className="mt-6 flex items-center justify-center gap-2 bg-grad px-6 py-4 text-base font-bold tracking-wide text-white rounded-full"
          >
            <Phone className="h-5 w-5" /> Call {site.phone}
          </a>
        </nav>
      </div>
    </header>
  );
}
