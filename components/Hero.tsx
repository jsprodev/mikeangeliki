"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import LedgerCard from "./LedgerCard";

const fadeUp = {
  hidden: { opacity: 0, y: 18 },
  show: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: 0.1 + i * 0.08, ease: [0.22, 1, 0.36, 1] as const },
  }),
};

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-32 pb-20 md:pt-44 md:pb-28">
      <div className="ledger-rule pointer-events-none absolute inset-0 opacity-[0.35]" />

      <div className="relative mx-auto grid max-w-6xl gap-16 px-6 md:grid-cols-[1.1fr_0.9fr] md:items-center md:px-10">
        <div>
          <motion.p
            initial="hidden"
            animate="show"
            variants={fadeUp}
            custom={0}
            className="mb-6 font-mono text-[12px] uppercase tracking-[0.2em] text-ledger"
          >
            Bookkeeping &amp; QuickBooks Advisory
          </motion.p>

          <motion.h1
            initial="hidden"
            animate="show"
            variants={fadeUp}
            custom={1}
            className="text-balance font-display text-[2.75rem] font-medium leading-[1.05] tracking-tight text-ink md:text-[4rem]"
          >
            Books that close
            <br />
            in <span className="italic text-ledger">days</span>, not weeks.
          </motion.h1>

          <motion.p
            initial="hidden"
            animate="show"
            variants={fadeUp}
            custom={2}
            className="mt-6 max-w-lg text-balance text-lg leading-relaxed text-slate"
          >
            I&apos;m Mike Angeliki, a CPA and QuickBooks ProAdvisor with 5+ years reconciling
            the books of small businesses and founders — so you get clean financials
            without touching a spreadsheet.
          </motion.p>

          <motion.div
            initial="hidden"
            animate="show"
            variants={fadeUp}
            custom={3}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <a
              href="#contact"
              className="group inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3.5 font-mono text-[13px] uppercase tracking-[0.1em] text-paper transition-colors hover:bg-ledger"
            >
              Book a free consult
              <ArrowUpRight
                size={16}
                className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </a>
            <a
              href="#work"
              className="font-mono text-[13px] uppercase tracking-[0.1em] text-ink underline decoration-line underline-offset-8 transition-colors hover:decoration-ledger"
            >
              See client results
            </a>
          </motion.div>

          <motion.div
            initial="hidden"
            animate="show"
            variants={fadeUp}
            custom={4}
            className="mt-14 flex flex-wrap gap-x-10 gap-y-4 border-t border-line pt-8"
          >
            <div>
              <p className="font-display text-2xl text-ink">80+</p>
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-slate">
                businesses served
              </p>
            </div>
            <div>
              <p className="font-display text-2xl text-ink">$40M+</p>
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-slate">
                books managed
              </p>
            </div>
            <div>
              <p className="font-display text-2xl text-ink">5.0</p>
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-slate">
                average client rating
              </p>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="md:justify-self-end"
        >
          <LedgerCard />
        </motion.div>
      </div>
    </section>
  );
}
