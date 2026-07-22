"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, MapPin, Phone, ArrowUpRight } from "lucide-react";

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <section id="contact" className="border-t border-line py-24 md:py-32">
      <div className="mx-auto grid max-w-6xl gap-14 px-6 md:grid-cols-[0.85fr_1.15fr] md:gap-20 md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="font-mono text-[12px] uppercase tracking-[0.2em] text-ledger">
            Contact
          </p>
          <h2 className="mt-4 text-balance font-display text-3xl font-medium leading-tight text-ink md:text-4xl">
            Let&apos;s look at your books together.
          </h2>
          <p className="mt-5 max-w-sm leading-relaxed text-slate">
            First call is free and runs about 30 minutes. Bring your last QuickBooks
            export, or don&apos;t — we can pull it up live.
          </p>

          <div className="mt-10 space-y-5">
            <a href="mailto:mike@angelikicpa.com" className="flex items-center gap-3 text-sm text-ink">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-ledger/10 text-ledger">
                <Mail size={16} />
              </span>
              mike@angelikicpa.com
            </a>
            <a href="tel:+15551234567" className="flex items-center gap-3 text-sm text-ink">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-ledger/10 text-ledger">
                <Phone size={16} />
              </span>
              (555) 123-4567
            </a>
            <div className="flex items-center gap-3 text-sm text-ink">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-ledger/10 text-ledger">
                <MapPin size={16} />
              </span>
              Serving clients remote &amp; on-site — Austin, TX
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="rounded-2xl border border-line bg-paper-dim/60 p-7 md:p-9"
        >
          {submitted ? (
            <div className="flex h-full min-h-[320px] flex-col items-center justify-center text-center">
              <p className="font-display text-2xl text-ink">Message sent.</p>
              <p className="mt-2 max-w-xs text-sm leading-relaxed text-slate">
                Mike replies within one business day. Talk soon.
              </p>
            </div>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setSubmitted(true);
              }}
              className="grid gap-5"
            >
              <div className="grid gap-5 sm:grid-cols-2">
                <label className="block">
                  <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-slate">
                    Name
                  </span>
                  <input
                    required
                    type="text"
                    name="name"
                    className="mt-2 w-full rounded-lg border border-line bg-paper px-4 py-3 text-sm text-ink outline-none transition-colors focus:border-ledger"
                    placeholder="Jane Founder"
                  />
                </label>
                <label className="block">
                  <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-slate">
                    Business
                  </span>
                  <input
                    type="text"
                    name="business"
                    className="mt-2 w-full rounded-lg border border-line bg-paper px-4 py-3 text-sm text-ink outline-none transition-colors focus:border-ledger"
                    placeholder="Northbound Coffee Co."
                  />
                </label>
              </div>

              <label className="block">
                <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-slate">
                  Email
                </span>
                <input
                  required
                  type="email"
                  name="email"
                  className="mt-2 w-full rounded-lg border border-line bg-paper px-4 py-3 text-sm text-ink outline-none transition-colors focus:border-ledger"
                  placeholder="jane@business.com"
                />
              </label>

              <label className="block">
                <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-slate">
                  What do you need help with?
                </span>
                <textarea
                  required
                  name="message"
                  rows={4}
                  className="mt-2 w-full resize-none rounded-lg border border-line bg-paper px-4 py-3 text-sm text-ink outline-none transition-colors focus:border-ledger"
                  placeholder="Our books haven't been reconciled since March..."
                />
              </label>

              <button
                type="submit"
                className="group mt-1 inline-flex w-fit items-center gap-2 rounded-full bg-ink px-6 py-3.5 font-mono text-[13px] uppercase tracking-[0.1em] text-paper transition-colors hover:bg-ledger"
              >
                Send message
                <ArrowUpRight
                  size={16}
                  className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </button>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  );
}
