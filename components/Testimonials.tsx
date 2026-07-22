"use client";

import { motion } from "framer-motion";
import { Quote } from "lucide-react";
import { testimonials } from "@/lib/data";

export default function Testimonials() {
  return (
    <section id="testimonials" className="border-t border-line bg-paper-dim/60 py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <div className="mb-14 max-w-xl">
          <p className="font-mono text-[12px] uppercase tracking-[0.2em] text-ledger">
            Testimonials
          </p>
          <h2 className="mt-4 text-balance font-display text-3xl font-medium leading-tight text-ink md:text-4xl">
            What it feels like when the books just work.
          </h2>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {testimonials.map((t, i) => (
            <motion.figure
              key={t.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: (i % 2) * 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="rounded-2xl border border-line bg-paper p-7"
            >
              <Quote size={22} className="text-brass" />
              <blockquote className="mt-4 text-balance font-display text-lg leading-snug text-ink">
                &ldquo;{t.quote}&rdquo;
              </blockquote>
              <figcaption className="mt-5 border-t border-line pt-4">
                <p className="text-sm font-medium text-ink">{t.name}</p>
                <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-slate">
                  {t.role}
                </p>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}
