"use client";

import { useState } from "react";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { testimonials } from "@/lib/site";

export default function Testimonials() {
  const [i, setI] = useState(0);
  const t = testimonials[i];
  const go = (d: number) =>
    setI((p) => (p + d + testimonials.length) % testimonials.length);

  return (
    <section id="reviews" className="py-24 bg-sand-50">
      <div className="container-x max-w-4xl">
        <div className="text-center">
          <p className="kicker text-cobalt-600">Neighbors Say</p>
          <h2 className="mt-3 text-4xl sm:text-5xl text-ink">
            Loved across <span className="text-grad">Abilene</span>
          </h2>
        </div>

        <div className="relative mt-12 rounded-3xl bg-white p-9 sm:p-12 shadow-card border border-sand-200">
          <Quote className="h-12 w-12 text-cobalt-100" />
          <div className="mt-4 flex gap-1">
            {[...Array(5)].map((_, j) => (
              <Star key={j} className="h-6 w-6 fill-amber-400 text-amber-400" />
            ))}
          </div>
          <p className="mt-5 text-xl sm:text-2xl leading-relaxed text-ink font-display">
            &ldquo;{t.text}&rdquo;
          </p>
          <div className="mt-8 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span className="grid place-items-center h-12 w-12 rounded-full bg-grad text-white font-bold text-lg">
                {t.name.charAt(0)}
              </span>
              <div>
                <div className="font-bold text-ink">{t.name}</div>
                <div className="text-sm text-slatey">{t.area}</div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <button
                onClick={() => go(-1)}
                aria-label="Previous review"
                className="grid place-items-center h-11 w-11 rounded-full border border-sand-200 text-cobalt-600 hover:bg-grad hover:text-white hover:border-transparent transition-colors"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                onClick={() => go(1)}
                aria-label="Next review"
                className="grid place-items-center h-11 w-11 rounded-full border border-sand-200 text-cobalt-600 hover:bg-grad hover:text-white hover:border-transparent transition-colors"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          </div>

          <div className="mt-6 flex gap-1.5">
            {testimonials.map((_, j) => (
              <button
                key={j}
                aria-label={`Go to review ${j + 1}`}
                onClick={() => setI(j)}
                className={`h-1.5 rounded-full transition-all ${
                  j === i ? "w-8 bg-grad" : "w-2 bg-sand-200"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
