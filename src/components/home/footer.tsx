"use client";

interface FooterProps {
  onOpenModal: () => void;
}

export function Footer({ onOpenModal }: FooterProps) {
  return (
    <footer id="contact" className="mt-3 rounded-[2rem] bg-[#0f2f63] p-[3.5rem_1.5rem] sm:p-[4rem_2.5rem] text-white">
      {/* CTA Band */}
      <div className="flex flex-col gap-6 border-b border-white/15 pb-[3.5rem] sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.22em] text-white/70">
            <span className="h-[0.375rem] w-[0.375rem] rounded-[62.5rem] bg-[#5790e6]" />
            <span>Get started</span>
          </div>
          <p className="mt-4 m-0 text-[3.75rem] font-medium leading-[0.92] tracking-[-0.02em]">
            <span className="block overflow-hidden pb-[0.14em]">Ready to</span>
            <span className="block overflow-hidden pb-[0.14em]">play?</span>
          </p>
        </div>

        <button
          onClick={onOpenModal}
          type="button"
          className="group inline-flex items-center gap-2 rounded-[62.5rem] bg-white px-[1.75rem] py-[0.875rem] text-sm font-medium uppercase tracking-wide text-[#0f2f63] transition-colors hover:bg-[#5790e6] hover:text-white cursor-pointer border-none"
        >
          <span>Book a Visit</span>
          <svg
            className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M5 12h14M13 6l6 6-6 6" />
          </svg>
        </button>
      </div>

      {/* Columns Grid */}
      <div className="grid grid-cols-1 md:grid-cols-[1.4fr_1fr_1fr_1fr] gap-10 py-[3.5rem]">
        {/* Brand Column */}
        <div className="max-w-[20rem]">
          <div className="flex items-center gap-2 text-lg font-medium uppercase tracking-[0.2em]">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="9" />
              <path d="M4.8 5.6A9 9 0 0 0 4.8 18.4" />
              <path d="M19.2 5.6a9 9 0 0 1 0 12.8" />
            </svg>
            <span>Baseline</span>
          </div>
          <p className="mt-4 text-sm leading-relaxed text-white/65">
            A members&apos; tennis club and academy where focused coaching meets championship courts.
          </p>
          <address className="mt-6 not-italic text-sm leading-relaxed text-white/80">
            <div><a href="mailto:play@baseline.club" className="hover:underline">play@baseline.club</a></div>
            <div><a href="tel:+12125550148" className="hover:underline">+1 (212) 555-0148</a></div>
            <div className="mt-1 text-white/55">120 Court Lane, New York</div>
          </address>
        </div>

        {/* Programs Column */}
        <nav aria-label="Programs Footer Navigation" className="flex flex-col">
          <div className="mb-4 text-xs font-medium uppercase tracking-[0.2em] text-white/50">Programs</div>
          <ul className="flex flex-col gap-3 list-none p-0 text-sm text-white/80">
            <li><a href="#junior" className="hover:text-white">Junior Development</a></li>
            <li><a href="#performance" className="hover:text-white">Performance Squad</a></li>
            <li><a href="#adult" className="hover:text-white">Adult Clinics</a></li>
            <li><a href="#private" className="hover:text-white">Private Coaching</a></li>
          </ul>
        </nav>

        {/* Club Column */}
        <nav aria-label="Club Footer Navigation" className="flex flex-col">
          <div className="mb-4 text-xs font-medium uppercase tracking-[0.2em] text-white/50">Club</div>
          <ul className="flex flex-col gap-3 list-none p-0 text-sm text-white/80">
            <li><a href="#membership" className="hover:text-white">Membership</a></li>
            <li><a href="#facilities" className="hover:text-white">Facilities</a></li>
            <li><a href="#club" className="hover:text-white">Events</a></li>
            <li><a href="#shop" className="hover:text-white">Pro Shop</a></li>
          </ul>
        </nav>

        {/* Company Column */}
        <nav aria-label="Company Footer Navigation" className="flex flex-col">
          <div className="mb-4 text-xs font-medium uppercase tracking-[0.2em] text-white/50">Company</div>
          <ul className="flex flex-col gap-3 list-none p-0 text-sm text-white/80">
            <li><a href="#about" className="hover:text-white">About</a></li>
            <li><a href="#programs" className="hover:text-white">Coaches</a></li>
            <li><a href="#careers" className="hover:text-white">Careers</a></li>
            <li><a href="#contact" className="hover:text-white">Contact</a></li>
          </ul>
        </nav>
      </div>

      {/* Bottom Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5 border-t border-white/15 pt-8 text-sm text-white/60">
        <div>© 2026 Baseline Tennis Club. All rights reserved.</div>
        <div className="flex gap-5">
          <a href="#instagram" className="hover:text-white">Instagram</a>
          <a href="#x" className="hover:text-white">X</a>
          <a href="#youtube" className="hover:text-white">YouTube</a>
          <a href="#linkedin" className="hover:text-white">LinkedIn</a>
        </div>
        <div className="flex gap-5">
          <a href="#privacy" className="hover:text-white">Privacy</a>
          <a href="#terms" className="hover:text-white">Terms</a>
        </div>
      </div>
    </footer>
  );
}
