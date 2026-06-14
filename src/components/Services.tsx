import Image from "next/image";
import {
  Flame,
  Pipette,
  Waves,
  Droplets,
  Wrench,
  Building2,
  ArrowUpRight,
  type LucideIcon,
} from "lucide-react";
import { services } from "@/lib/site";
import Reveal from "./Reveal";

const icons: Record<string, LucideIcon> = {
  Flame,
  Pipette,
  Waves,
  Droplets,
  Wrench,
  Building2,
};

export default function Services() {
  return (
    <section id="services" className="py-24 bg-white">
      <div className="container-x">
        <Reveal className="max-w-2xl mx-auto text-center">
          <p className="kicker text-cobalt-600">What We Do</p>
          <h2 className="mt-3 text-4xl sm:text-5xl text-ink">
            A full range of <span className="text-grad">plumbing services</span>
          </h2>
          <p className="mt-5 text-lg text-slatey">
            From water heaters to whole sewer lines — done right, guaranteed, by a
            plumber who treats your home like his own.
          </p>
        </Reveal>

        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((s, i) => {
            const Icon = icons[s.icon] ?? Wrench;
            return (
              <Reveal
                key={s.title}
                delay={((i % 3) + 1) as 1 | 2 | 3}
                className="group overflow-hidden rounded-2xl bg-white border border-sand-200 shadow-soft transition-all duration-300 hover:-translate-y-1.5 hover:shadow-card"
              >
                <div className="relative h-44 overflow-hidden">
                  <Image
                    src={s.img}
                    alt={s.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-cobalt-950/70 to-transparent" />
                  <span className="absolute bottom-3 left-3 grid place-items-center h-11 w-11 rounded-xl bg-white text-cobalt-600 shadow-md">
                    <Icon className="h-6 w-6" />
                  </span>
                </div>
                <div className="p-6">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="text-xl text-ink">{s.title}</h3>
                    <ArrowUpRight className="h-5 w-5 text-sand-200 group-hover:text-cobalt-500 transition-colors shrink-0 mt-1" />
                  </div>
                  <p className="mt-2.5 text-[15px] leading-relaxed text-slatey">
                    {s.desc}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
