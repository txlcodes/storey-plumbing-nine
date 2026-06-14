import { steps } from "@/lib/site";
import Reveal from "./Reveal";

export default function Steps() {
  return (
    <section id="process" className="py-24 bg-white">
      <div className="container-x">
        <Reveal className="max-w-2xl mx-auto text-center">
          <p className="kicker text-cobalt-600">How It Works</p>
          <h2 className="mt-3 text-4xl sm:text-5xl text-ink">
            Simple, honest, <span className="text-grad">guaranteed</span>
          </h2>
        </Reveal>

        <div className="mt-16 grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((p, i) => (
            <Reveal
              key={p.step}
              delay={((i % 4) + 1) as 1 | 2 | 3 | 4}
              className="relative rounded-2xl border border-sand-200 bg-sand-50/60 p-7 transition-all hover:bg-white hover:shadow-card hover:-translate-y-1"
            >
              <div className="grid place-items-center h-12 w-12 rounded-full bg-grad text-white font-display font-bold text-xl">
                {p.step}
              </div>
              <h3 className="mt-4 text-xl text-ink">{p.title}</h3>
              <p className="mt-2.5 text-[15px] leading-relaxed text-slatey">
                {p.desc}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
