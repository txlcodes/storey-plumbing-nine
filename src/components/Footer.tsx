import Image from "next/image";
import { Phone, MapPin, Clock } from "lucide-react";
import { site, nav, services } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="bg-cobalt-950 text-white/65">
      <div className="container-x py-16 grid md:grid-cols-2 lg:grid-cols-4 gap-12">
        <div>
          <span className="inline-block rounded-xl bg-white px-3 py-2.5">
            <Image
              src="/images/logo.png"
              alt="Storey Plumbing"
              width={160}
              height={77}
              className="h-12 w-auto"
            />
          </span>
          <p className="mt-5 text-sm leading-relaxed">
            Full-service plumbing for the greater Abilene, TX area. We treat every
            customer like a neighbor — and we stand behind every job.
          </p>
          <p className="mt-4 tagline text-amber-400 text-base">
            &ldquo;{site.tagline}&rdquo;
          </p>
        </div>

        <div>
          <h4 className="text-white font-display text-lg">Explore</h4>
          <ul className="mt-5 space-y-3 text-sm">
            {nav.map((n) => (
              <li key={n.href}>
                <a href={n.href} className="hover:text-amber-400 transition-colors">
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-white font-display text-lg">Services</h4>
          <ul className="mt-5 space-y-3 text-sm">
            {services.map((s) => (
              <li key={s.title}>
                <a href="#services" className="hover:text-amber-400 transition-colors">
                  {s.title}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-white font-display text-lg">Contact</h4>
          <ul className="mt-5 space-y-4 text-sm">
            <li className="flex items-start gap-3">
              <Phone className="h-4 w-4 mt-0.5 text-amber-400 shrink-0" />
              <a href={site.phoneHref} className="hover:text-amber-400 transition-colors">
                {site.phone}
              </a>
            </li>
            <li className="flex items-start gap-3">
              <MapPin className="h-4 w-4 mt-0.5 text-amber-400 shrink-0" />
              <a
                href={site.mapsHref}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-amber-400 transition-colors"
              >
                {site.address}
              </a>
            </li>
            <li className="flex items-start gap-3">
              <Clock className="h-4 w-4 mt-0.5 text-amber-400 shrink-0" />
              <span>{site.hours}</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-x py-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
          <p>© {new Date().getFullYear()} {site.name}. All rights reserved.</p>
          <p>Serving Abilene &amp; Taylor County · We Support Our Troops</p>
        </div>
      </div>
    </footer>
  );
}
