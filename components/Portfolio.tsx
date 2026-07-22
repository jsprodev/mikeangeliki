"use client";

import { motion } from "framer-motion";
import { portfolio } from "@/lib/data";

export default function Portfolio() {
  return (
    <section id="work" className="border-t border-line py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <div className="mb-14 max-w-xl">
          <p className="font-mono text-[12px] uppercase tracking-[0.2em] text-ledger">
            Client work
          </p>
          <h2 className="mt-4 text-balance font-display text-3xl font-medium leading-tight text-ink md:text-4xl">
            Three books, before and after.
          </h2>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {portfolio.map((p, i) => (
            <motion.article
              key={p.client}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.55, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col rounded-2xl border border-line bg-paper p-7"
            >
              <div className="mb-6 flex items-baseline justify-between gap-3">
                <div>
                  <h3 className="font-display text-xl font-medium text-ink">
                    {p.client}
                  </h3>
                  <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.1em] text-slate">
                    {p.industry}
                  </p>
                </div>
              </div>

              <div className="space-y-4 text-sm leading-relaxed text-slate">
                <div>
                  <p className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-slate/70">
                    Before
                  </p>
                  <p className="mt-1">{p.challenge}</p>
                </div>
                <div>
                  <p className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-slate/70">
                    After
                  </p>
                  <p className="mt-1">{p.result}</p>
                </div>
              </div>

              <div className="mt-auto flex items-end justify-between border-t border-line pt-6">
                <div>
                  <p className="font-display text-3xl text-ledger">{p.metric}</p>
                  <p className="font-mono text-[10.5px] uppercase tracking-[0.1em] text-slate">
                    {p.metricLabel}
                  </p>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
