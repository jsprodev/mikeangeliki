import { clients } from "@/lib/data";

export default function TrustBar() {
  return (
    <section className="border-y border-line bg-paper-dim/60 py-8">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <p className="mb-6 text-center font-mono text-[11px] uppercase tracking-[0.2em] text-slate">
          Trusted with the books of
        </p>
        <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-4">
          {clients.map((name) => (
            <span
              key={name}
              className="font-display text-lg italic text-ink/50 transition-colors hover:text-ink"
            >
              {name}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
