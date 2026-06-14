import Image from "next/image";
import { Phone, Star, ArrowRight, ShieldCheck, Clock, BadgePercent } from "lucide-react";
import { site } from "@/lib/site";

export default function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden bg-sand-50 pt-32 md:pt-40 pb-20"
    >
      {/* soft decorative shapes */}
      <div className="absolute -top-24 -right-24 h-[26rem] w-[26rem] rounded-full bg-cobalt-100/60 blur-2xl" />
      <div className="absolute bottom-0 -left-20 h-72 w-72 rounded-full bg-amber-400/10 blur-2xl" />

      <div className="container-x relative grid lg:grid-cols-2 gap-12 items-center">
        {/* Copy */}
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-cobalt-200 bg-white px-4 py-1.5 shadow-sm">
            <span className="flex">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-4 w-4 fill-amber-400 text-amber-400" />
              ))}
            </span>
            <span className="text-sm font-semibold text-ink">
              Trusted across {site.region}
            </span>
          </div>

          <h1 className="mt-6 text-ink text-[2.7rem] leading-[1.04] sm:text-6xl">
            Abilene&apos;s{" "}
            <span className="text-grad">go-to plumber</span> for over a decade.
          </h1>

          <p className="mt-5 tagline text-xl text-cobalt-700">
            &ldquo;{site.tagline}&rdquo;
          </p>

          <p className="mt-5 max-w-xl text-lg text-slatey leading-relaxed">
            For all your plumbing repair needs, trust Storey Plumbing. We offer a
            full range of services across the greater Abilene area — and we treat
            every customer like a neighbor.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row gap-4">
            <a
              href={site.phoneHref}
              className="group inline-flex items-center justify-center gap-2.5 bg-grad px-8 py-4 text-base font-bold tracking-wide text-white rounded-full shadow-[0_16px_40px_-12px_rgba(35,72,214,0.6)] transition-all hover:-translate-y-0.5"
            >
              <Phone className="h-5 w-5" />
              {site.phone}
            </a>
            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-cobalt-200 bg-white px-8 py-4 text-base font-bold text-ink transition-all hover:border-cobalt-400 hover:text-cobalt-600"
            >
              Free Estimate
              <ArrowRight className="h-5 w-5" />
            </a>
          </div>

          <div className="mt-9 flex flex-wrap gap-x-7 gap-y-3">
            {[
              { icon: Clock, label: "24/7 emergency service" },
              { icon: ShieldCheck, label: "Work guaranteed" },
              { icon: BadgePercent, label: "Senior & military discounts" },
            ].map((b) => (
              <div key={b.label} className="flex items-center gap-2.5">
                <b.icon className="h-5 w-5 text-cobalt-500" />
                <span className="text-sm font-semibold text-ink/80">{b.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Image */}
        <div className="relative">
          <div className="relative aspect-[4/5] sm:aspect-square overflow-hidden rounded-[2rem] shadow-card">
            <Image
              src="/images/hero.jpg"
              alt="Storey Plumbing technician at work in Abilene"
              fill
              priority
              className="object-cover"
            />
          </div>

          {/* Floating "We Support Our Troops" card */}
          <div className="absolute -bottom-5 -left-3 sm:left-6 flex items-center gap-3 rounded-2xl bg-white px-5 py-4 shadow-card animate-floaty">
            <span className="grid place-items-center h-12 w-12 rounded-xl bg-grad text-white">
              <BadgePercent className="h-6 w-6" />
            </span>
            <div>
              <div className="font-bold text-ink font-display leading-tight">
                We Support Our Troops
              </div>
              <div className="text-xs font-semibold text-slatey mt-0.5">
                Senior &amp; military discounts
              </div>
            </div>
          </div>

          {/* Floating free-estimate chip */}
          <div className="absolute -top-4 right-2 sm:right-8 rounded-2xl bg-amber-400 px-5 py-3 text-ink shadow-card">
            <div className="font-display font-bold text-lg leading-none">Free</div>
            <div className="text-xs font-semibold mt-0.5">Estimates</div>
          </div>
        </div>
      </div>
    </section>
  );
}
