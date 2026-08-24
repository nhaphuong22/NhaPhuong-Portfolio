"use client";

import { useEffect, useState } from "react";
import { useScroll } from "@/hooks/smooth-scroll/use-scroll";

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ContactModal({ isOpen, onClose }: ContactModalProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [name, setName] = useState("");
  const start = useScroll((state) => state.start);
  const stop = useScroll((state) => state.stop);

  useEffect(() => {
    if (isOpen) {
      stop();
      const focusTimer = setTimeout(() => {
        document.getElementById("full-name-input")?.focus();
      }, 120);
      return () => clearTimeout(focusTimer);
    } else {
      start();
      const resetTimer = setTimeout(() => {
        setSubmitted(false);
        setIsSubmitting(false);
        setName("");
      }, 350);
      return () => clearTimeout(resetTimer);
    }
  }, [isOpen, start, stop]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
    }, 800);
  };

  const firstName = name.trim() ? name.trim().split(" ")[0] : "there";

  return (
    <div className="fixed inset-0 z-[90] flex items-end sm:items-center justify-center p-3 sm:p-6">
      {/* Backdrop */}
      <div
        onClick={onClose}
        className="absolute inset-0 bg-[#0f2f63]/40 backdrop-blur-md transition-opacity duration-300"
      />

      {/* Panel */}
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-heading"
        className="relative z-10 max-h-[92svh] w-full max-w-[32rem] overflow-y-auto rounded-[2rem] bg-white p-6 sm:p-8 text-[#0a0a0a] shadow-2xl transition-all duration-400 ease-out"
      >
        <div className="flex items-center justify-between">
          <div className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.22em] text-[#717784]">
            <span className="h-[0.375rem] w-[0.375rem] rounded-[62.5rem] bg-[#2563c9]" />
            <span>Book a visit</span>
          </div>

          <button
            onClick={onClose}
            type="button"
            className="group grid h-10 w-10 place-items-center rounded-[62.5rem] bg-[#f4f4f4] transition-colors hover:bg-[#e6e8ec] border-none cursor-pointer"
            aria-label="Close modal"
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="transition-transform duration-300 group-hover:rotate-90"
            >
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </div>

        <h2 id="modal-heading" className="mt-3 text-[2.25rem] sm:text-[3rem] font-medium leading-[0.95] tracking-[-0.02em]">
          <span className="block overflow-hidden pb-[0.14em]">Come see</span>
          <span className="block overflow-hidden pb-[0.14em]">the courts</span>
        </h2>

        {!submitted ? (
          <form onSubmit={handleSubmit} className="mt-7 flex flex-col gap-4" noValidate>
            <div className="flex flex-col gap-1.5">
              <label htmlFor="full-name-input" className="text-xs font-medium uppercase tracking-[0.18em] text-[#717784]">
                Full name
              </label>
              <input
                id="full-name-input"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Alex Rivera"
                required
                className="w-full rounded-xl border border-[#e6e8ec] bg-white p-[0.75rem_1rem] text-sm text-[#0a0a0a] focus:border-[#5790e6] focus:outline-none focus:ring-2 focus:ring-[#5790e6]"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="email-input" className="text-xs font-medium uppercase tracking-[0.18em] text-[#717784]">
                Email
              </label>
              <input
                id="email-input"
                type="email"
                placeholder="you@email.com"
                required
                className="w-full rounded-xl border border-[#e6e8ec] bg-white p-[0.75rem_1rem] text-sm text-[#0a0a0a] focus:border-[#5790e6] focus:outline-none focus:ring-2 focus:ring-[#5790e6]"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="message-input" className="text-xs font-medium uppercase tracking-[0.18em] text-[#717784]">
                What would you like to play?
              </label>
              <textarea
                id="message-input"
                rows={3}
                placeholder="I'd love to try a private lesson on the clay courts…"
                className="w-full rounded-xl border border-[#e6e8ec] bg-white p-[0.75rem_1rem] text-sm text-[#0a0a0a] focus:border-[#5790e6] focus:outline-none focus:ring-2 focus:ring-[#5790e6]"
              />
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="mt-2 w-full rounded-[62.5rem] bg-[#0a0a0a] p-[0.875rem_1.75rem] text-sm font-medium uppercase tracking-wide text-white transition-colors hover:bg-[#0f2f63] disabled:opacity-60 cursor-pointer border-none"
            >
              {isSubmitting ? "Sending…" : "Request a visit"}
            </button>
          </form>
        ) : (
          <div className="mt-8 flex flex-col items-center gap-3 rounded-[1.5rem] bg-[#f4f4f4] p-6 text-center">
            <div className="grid h-12 w-12 place-items-center rounded-[62.5rem] bg-[#2563c9] text-white">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h3 className="text-lg font-medium text-[#0a0a0a]">Request received</h3>
            <p className="text-sm leading-relaxed text-[#717784]">
              Thanks, {firstName} — our team will be in touch to lock in your visit.
            </p>
            <button
              onClick={onClose}
              className="mt-2 rounded-[62.5rem] bg-[#0a0a0a] px-7 py-3 text-sm font-medium uppercase tracking-wide text-white transition-colors hover:bg-[#0f2f63] cursor-pointer border-none"
              type="button"
            >
              Done
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
