"use client";

import { motion } from "framer-motion";
import { services } from "@/lib/data";

export default function Services() {
  return (
    <section id="services" className="border-t border-line py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <div className="mb-14 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-mono text-[12px] uppercase tracking-[0.2em] text-ledger">
              Services
            </p>
            <h2 className="mt-4 max-w-xl text-balance font-display text-3xl font-medium leading-tight text-ink md:text-4xl">
              Line items, not vague packages.
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-slate">
            Every engagement starts with a written scope. Pricing below is a starting
            point — your quote depends on transaction volume and entity complexity.
          </p>
        </div>

        <div className="border-t border-line">
          {services.map((s, i) => (
            <motion.div
              key={s.code}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: i * 0.05, ease: [0.22, 1, 0.36, 1] }}
              className="group grid grid-cols-[auto_1fr] items-start gap-x-6 border-b border-line py-7 md:grid-cols-[3rem_1fr_auto]"
            >
              <span className="font-mono text-sm text-slate/70">{s.code}</span>
              <div className="pr-4">
                <h3 className="font-display text-xl font-medium text-ink transition-colors group-hover:text-ledger md:text-[1.35rem]">
                  {s.name}
                </h3>
                <p className="mt-2 max-w-xl text-balance leading-relaxed text-slate">
                  {s.detail}
                </p>
              </div>
              <span className="col-span-2 mt-3 font-mono text-sm tabular-nums text-brass md:col-span-1 md:mt-0 md:self-center md:justify-self-end">
                {s.price}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
