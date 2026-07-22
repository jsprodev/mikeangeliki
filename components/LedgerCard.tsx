"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";

const rows = [
  { label: "Stripe Payout", account: "Revenue : Sales", amount: "4,210.00", debit: false },
  { label: "AWS Invoice #4471", account: "Software & Hosting", amount: "312.44", debit: true },
  { label: "Payroll — Jul 15", account: "Wages & Salaries", amount: "8,900.00", debit: true },
  { label: "Client Retainer — Ridgeline", account: "Revenue : Services", amount: "3,000.00", debit: false },
  { label: "Office Lease", account: "Rent Expense", amount: "1,450.00", debit: true },
];

const container = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.28,
      delayChildren: 0.3,
    },
  },
};

const row = {
  hidden: { opacity: 0, x: 14 },
  show: { opacity: 1, x: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] as const } },
};

export default function LedgerCard() {
  return (
    <motion.div
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.4 }}
      variants={container}
      className="relative w-full max-w-md rounded-2xl border border-line bg-paper shadow-[0_30px_60px_-25px_rgba(11,18,16,0.35)]"
    >
      <div className="flex items-center justify-between border-b border-line px-5 py-4">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-slate">
            General Ledger
          </p>
          <p className="font-display text-base font-medium text-ink">July Reconciliation</p>
        </div>
        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-ledger/10">
          <span className="h-2 w-2 rounded-full bg-ledger" />
        </span>
      </div>

      <div className="divide-y divide-line">
        {rows.map((r) => (
          <motion.div
            key={r.label}
            variants={row}
            className="flex items-center justify-between px-5 py-3"
          >
            <div className="min-w-0">
              <p className="truncate text-sm text-ink">{r.label}</p>
              <p className="truncate font-mono text-[11px] uppercase tracking-[0.06em] text-slate">
                {r.account}
              </p>
            </div>
            <span
              className={`shrink-0 pl-3 font-mono text-sm tabular-nums ${
                r.debit ? "text-ink" : "text-ledger"
              }`}
            >
              {r.debit ? "−" : "+"}${r.amount}
            </span>
          </motion.div>
        ))}
      </div>

      <motion.div
        variants={row}
        className="flex items-center justify-between rounded-b-2xl bg-ledger px-5 py-4"
      >
        <span className="font-mono text-[12px] uppercase tracking-[0.14em] text-paper/85">
          Books balanced
        </span>
        <motion.span
          initial={{ scale: 0 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 1.75, type: "spring", stiffness: 320, damping: 16 }}
          className="flex h-6 w-6 items-center justify-center rounded-full bg-paper"
        >
          <Check size={14} strokeWidth={3} className="text-ledger" />
        </motion.span>
      </motion.div>
    </motion.div>
  );
}
