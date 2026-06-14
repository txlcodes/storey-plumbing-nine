import Image from "next/image";
import { MapPin, Navigation } from "lucide-react";
import { areas, site } from "@/lib/site";
import Reveal from "./Reveal";

export default function Areas() {
  return (
    <section id="areas" className="py-24 bg-white overflow-hidden">
      <div className="container-x grid lg:grid-cols-2 gap-14 items-center">
        <Reveal>
          <p className="kicker text-cobalt-600">Service Area</p>
          <h2 className="mt-3 text-4xl sm:text-5xl text-ink">
            Proudly serving <span className="text-grad">greater Abilene</span>
          </h2>
          <p className="mt-5 text-lg text-slatey max-w-lg">
            From our shop on East South 11th Street, we serve Abilene and the
            surrounding Taylor County communities — fast, friendly, and local.
          </p>

          <div className="mt-8 flex flex-wrap gap-2.5">
            {areas.map((a) => (
              <span
                key={a}
                className="inline-flex items-center gap-1.5 rounded-full border border-sand-200 bg-sand-50 px-4 py-2 text-sm font-semibold text-ink transition-colors hover:border-cobalt-400 hover:text-cobalt-600"
              >
                <MapPin className="h-3.5 w-3.5 text-cobalt-500" />
                {a}
              </span>
            ))}
          </div>

          <div className="mt-8 flex flex-col sm:flex-row sm:items-center gap-4 rounded-2xl border border-sand-200 bg-sand-50 p-5">
            <div className="flex-1">
              <div className="kicker text-cobalt-600 text-[10px]">Our Shop</div>
              <div className="mt-1.5 font-semibold text-ink">{site.address}</div>
            </div>
            <a
              href={site.mapsHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-grad px-5 py-3 text-sm font-bold tracking-wide text-white transition-all hover:-translate-y-0.5"
            >
              <Navigation className="h-4 w-4" /> Get Directions
            </a>
          </div>
        </Reveal>

        <Reveal className="relative" delay={1}>
          <div className="relative aspect-[5/4] overflow-hidden rounded-[2rem] shadow-card">
            <Image
              src="/images/plumber.jpg"
              alt="Storey Plumbing — serving the greater Abilene area"
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-cobalt-950/60 to-transparent" />
            <div className="absolute bottom-5 left-5 right-5 flex items-center gap-3 rounded-2xl bg-white/95 backdrop-blur px-5 py-4">
              <span className="grid place-items-center h-11 w-11 rounded-full bg-grad text-white shrink-0">
                <MapPin className="h-5 w-5" />
              </span>
              <div>
                <div className="font-bold text-ink">{site.name}</div>
                <div className="text-sm text-slatey">{site.hours}</div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
