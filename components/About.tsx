"use client";

import { motion } from "framer-motion";
import { GraduationCap } from "lucide-react";
import { credentials } from "@/lib/data";

export default function About() {
  return (
    <section id="about" className="py-24 md:py-32">
      <div className="mx-auto grid max-w-6xl gap-14 px-6 md:grid-cols-[0.8fr_1.2fr] md:gap-20 md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="sticky top-28">
            <div className="flex h-56 w-56 items-center justify-center rounded-2xl bg-ink font-display text-6xl text-paper">
              MA
            </div>
            <div className="mt-6 space-y-2.5">
              {credentials.map((c) => (
                <div key={c} className="flex items-start gap-2.5 text-sm text-slate">
                  <GraduationCap size={16} className="mt-0.5 shrink-0 text-ledger" />
                  <span>{c}</span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="font-mono text-[12px] uppercase tracking-[0.2em] text-ledger">
            About
          </p>
          <h2 className="mt-4 text-balance font-display text-3xl font-medium leading-tight text-ink md:text-4xl">
            Five years of finding the transaction everyone else missed.
          </h2>
          <div className="mt-6 space-y-5 text-balance leading-relaxed text-slate">
            <p>
              I started Mike Angeliki, CPA after watching too many founders lose sleep
              over books they didn&apos;t trust — not because the numbers were wrong, but
              because no one had explained them. Since then I&apos;ve reconciled millions
              in transactions for coffee shops, studios, dental practices, and seed-stage
              startups alike.
            </p>
            <p>
              My approach is simple: keep the chart of accounts boring, close every month
              on schedule, and never let a client find out something&apos;s wrong from
              their bank balance before they hear it from me.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-2 gap-6 border-t border-line pt-8 sm:grid-cols-4">
            {[
              { value: "5+", label: "years practicing" },
              { value: "80+", label: "businesses served" },
              { value: "$40M+", label: "in books managed" },
              { value: "99.6%", label: "reconciliation accuracy" },
            ].map((s) => (
              <div key={s.label}>
                <p className="font-display text-2xl text-ink">{s.value}</p>
                <p className="mt-1 font-mono text-[10.5px] uppercase leading-tight tracking-[0.1em] text-slate">
                  {s.label}
                </p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
