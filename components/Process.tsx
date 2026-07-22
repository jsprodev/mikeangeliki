"use client";

import { motion } from "framer-motion";
import { process } from "@/lib/data";

export default function Process() {
  return (
    <section id="process" className="bg-ink py-24 text-paper md:py-32">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <div className="mb-16 max-w-xl">
          <p className="font-mono text-[12px] uppercase tracking-[0.2em] text-brass-light">
            How we work
          </p>
          <h2 className="mt-4 text-balance font-display text-3xl font-medium leading-tight md:text-4xl">
            A fixed sequence, because your books deserve one.
          </h2>
        </div>

        <div className="grid gap-px overflow-hidden rounded-2xl bg-line-dark md:grid-cols-4">
          {process.map((p, i) => (
            <motion.div
              key={p.step}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.5, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="bg-ink px-6 py-8"
            >
              <span className="font-mono text-xs text-slate-dark">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-4 font-display text-lg font-medium">{p.step}</h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-dark">{p.detail}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
