"use client";

import { useState } from "react";
import { Phone, MapPin, Clock, BadgePercent, CheckCircle2 } from "lucide-react";
import { site, services } from "@/lib/site";

const details = [
  { icon: Phone, label: "Call Us", value: site.phone, href: site.phoneHref },
  { icon: MapPin, label: "Our Shop", value: site.address, href: site.mapsHref },
  { icon: Clock, label: "Hours", value: site.hours },
  { icon: BadgePercent, label: "Discounts", value: "Senior & Military" },
];

export default function Contact() {
  const [sent, setSent] = useState(false);

  return (
    <section id="contact" className="py-24 bg-white">
      <div className="container-x grid lg:grid-cols-2 gap-0 rounded-[2rem] overflow-hidden shadow-card">
        {/* Left */}
        <div className="bg-grad-deep p-10 sm:p-14 text-white relative overflow-hidden">
          <div className="absolute -top-20 -right-20 h-64 w-64 rounded-full bg-amber-400/15 blur-3xl" />
          <p className="kicker text-amber-400 relative">Get In Touch</p>
          <h2 className="mt-3 text-4xl sm:text-5xl relative">
            Let&apos;s get it fixed.
          </h2>
          <p className="mt-5 tagline text-xl text-cobalt-200 relative">
            &ldquo;{site.tagline}&rdquo;
          </p>
          <p className="mt-5 text-white/75 max-w-md leading-relaxed relative">
            Call for 24/7 emergency repair, or request your free estimate. We&apos;ll
            treat you like the neighbor you are.
          </p>

          <a
            href={site.phoneHref}
            className="relative mt-8 inline-flex items-center gap-3 rounded-full bg-amber-400 px-8 py-4 text-lg font-bold tracking-wide text-ink transition-all hover:-translate-y-0.5"
          >
            <Phone className="h-5 w-5" /> {site.phone}
          </a>

          <div className="mt-12 grid sm:grid-cols-2 gap-8 relative">
            {details.map((d) => {
              const inner = (
                <div className="flex items-start gap-3">
                  <d.icon className="h-5 w-5 text-amber-400 mt-0.5 shrink-0" />
                  <div>
                    <div className="text-[11px] tracking-[0.2em] uppercase text-white/50">
                      {d.label}
                    </div>
                    <div className="mt-1 text-sm text-white">{d.value}</div>
                  </div>
                </div>
              );
              return d.href ? (
                <a key={d.label} href={d.href} className="hover:opacity-80 transition-opacity">
                  {inner}
                </a>
              ) : (
                <div key={d.label}>{inner}</div>
              );
            })}
          </div>
        </div>

        {/* Form */}
        <div className="bg-white p-10 sm:p-14 border border-sand-200 border-l-0">
          {sent ? (
            <div className="h-full min-h-[420px] flex flex-col items-center justify-center text-center">
              <CheckCircle2 className="h-14 w-14 text-cobalt-500" />
              <h3 className="mt-5 text-3xl text-ink">Thank you, neighbor!</h3>
              <p className="mt-3 text-slatey max-w-sm">
                We&apos;ll be in touch shortly. For an emergency, call{" "}
                <a href={site.phoneHref} className="text-cobalt-600 font-semibold">
                  {site.phone}
                </a>{" "}
                any time, day or night.
              </p>
            </div>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setSent(true);
              }}
              className="space-y-5"
            >
              <h3 className="text-3xl text-ink">Request a free estimate</h3>
              <div className="grid sm:grid-cols-2 gap-5">
                <Field label="Full Name" name="name" placeholder="Jane Smith" required />
                <Field label="Phone" name="phone" type="tel" placeholder="(325) 555-0123" required />
              </div>
              <Field label="Email" name="email" type="email" placeholder="you@email.com" />
              <div>
                <label className="block text-sm font-semibold text-ink mb-1.5">
                  Service Needed
                </label>
                <select
                  name="service"
                  defaultValue=""
                  className="w-full rounded-xl border border-sand-200 bg-sand-50 px-4 py-3 text-[15px] text-ink outline-none transition focus:border-cobalt-400 focus:bg-white"
                >
                  <option value="" disabled>
                    Select a service…
                  </option>
                  {services.map((s) => (
                    <option key={s.title}>{s.title}</option>
                  ))}
                  <option>Other / Not sure</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold text-ink mb-1.5">
                  How can we help?
                </label>
                <textarea
                  name="message"
                  rows={4}
                  placeholder="Describe the issue…"
                  className="w-full rounded-xl border border-sand-200 bg-sand-50 px-4 py-3 text-[15px] text-ink outline-none transition focus:border-cobalt-400 focus:bg-white resize-none"
                />
              </div>
              <button
                type="submit"
                className="w-full rounded-full bg-grad px-6 py-4 text-base font-bold tracking-wide text-white shadow-[0_14px_30px_-12px_rgba(35,72,214,0.7)] transition-all hover:-translate-y-0.5"
              >
                Get My Free Estimate
              </button>
              <p className="text-center text-xs text-slatey">
                Free estimates · Work guaranteed · Senior &amp; military discounts
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

function Field({
  label,
  name,
  type = "text",
  placeholder,
  required,
}: {
  label: string;
  name: string;
  type?: string;
  placeholder?: string;
  required?: boolean;
}) {
  return (
    <div>
      <label className="block text-sm font-semibold text-ink mb-1.5">
        {label} {required && <span className="text-cobalt-500">*</span>}
      </label>
      <input
        type={type}
        name={name}
        placeholder={placeholder}
        required={required}
        className="w-full rounded-xl border border-sand-200 bg-sand-50 px-4 py-3 text-[15px] text-ink outline-none transition focus:border-cobalt-400 focus:bg-white"
      />
    </div>
  );
}
