import Image from "next/image";
import {
  Heart,
  ShieldCheck,
  ClipboardCheck,
  BadgePercent,
  Phone,
  type LucideIcon,
} from "lucide-react";
import { reasons, site } from "@/lib/site";
import Reveal from "./Reveal";

const icons: Record<string, LucideIcon> = {
  Heart,
  ShieldCheck,
  ClipboardCheck,
  BadgePercent,
};

export default function Why() {
  return (
    <section id="why" className="py-24 bg-sand-50 overflow-hidden">
      <div className="container-x grid lg:grid-cols-2 gap-14 items-center">
        <Reveal className="relative order-2 lg:order-1">
          <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] shadow-card">
            <Image
              src="/images/home.jpg"
              alt="A warm Abilene home served by Storey Plumbing"
              fill
              className="object-cover"
            />
          </div>
          <div className="absolute -bottom-6 right-3 sm:right-8 rounded-2xl bg-white px-6 py-5 shadow-card max-w-[15rem]">
            <p className="tagline text-cobalt-700 text-lg leading-snug">
              &ldquo;{site.tagline}&rdquo;
            </p>
          </div>
        </Reveal>

        <div className="order-1 lg:order-2">
          <Reveal>
            <p className="kicker text-cobalt-600">Why Storey Plumbing</p>
            <h2 className="mt-3 text-4xl sm:text-5xl text-ink">
              We treat every customer like a <span className="text-grad">neighbor.</span>
            </h2>
            <p className="mt-5 text-lg text-slatey leading-relaxed">
              At Storey Plumbing, we take the time to understand exactly what you
              need from us. No upselling, no rush — just honest, guaranteed work
              from people who care about this community.
            </p>
          </Reveal>

          <div className="mt-8 grid sm:grid-cols-2 gap-4">
            {reasons.map((r, i) => {
              const Icon = icons[r.icon] ?? Heart;
              return (
                <Reveal
                  key={r.title}
                  delay={((i % 4) + 1) as 1 | 2 | 3 | 4}
                  className="rounded-2xl bg-white border border-sand-200 p-5 transition-colors hover:border-cobalt-300"
                >
                  <span className="grid place-items-center h-11 w-11 rounded-xl bg-grad text-white">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-4 text-lg text-ink">{r.title}</h3>
                  <p className="mt-1.5 text-[14px] leading-relaxed text-slatey">
                    {r.desc}
                  </p>
                </Reveal>
              );
            })}
          </div>

          <Reveal className="mt-8" delay={2}>
            <a
              href={site.phoneHref}
              className="inline-flex items-center gap-2 rounded-full bg-cobalt-950 px-7 py-3.5 font-bold tracking-wide text-white transition-all hover:bg-cobalt-800 hover:-translate-y-0.5"
            >
              <Phone className="h-4 w-4 text-amber-400" /> Call {site.phone}
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
