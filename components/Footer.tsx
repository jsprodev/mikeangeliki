export default function Footer() {
  return (
    <footer className="border-t border-line bg-ink text-paper">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-6 py-10 md:flex-row md:items-center md:justify-between md:px-10">
        <div>
          <p className="font-display text-lg">Mike Angeliki, CPA</p>
          <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.14em] text-slate-dark">
            Bookkeeping · QuickBooks · Payroll · Tax
          </p>
        </div>

        <nav className="flex flex-wrap gap-x-6 gap-y-2 font-mono text-[12px] uppercase tracking-[0.1em] text-slate-dark">
          <a href="#services" className="hover:text-paper">Services</a>
          <a href="#work" className="hover:text-paper">Work</a>
          <a href="#testimonials" className="hover:text-paper">Testimonials</a>
          <a href="#contact" className="hover:text-paper">Contact</a>
        </nav>

        <p className="font-mono text-[11px] text-slate-dark">
          © {new Date().getFullYear()} Mike Angeliki, CPA. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
