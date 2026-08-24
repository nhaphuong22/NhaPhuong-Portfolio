"use client";

import { useEffect } from "react";
import { useScroll } from "@/hooks/smooth-scroll/use-scroll";

interface FullscreenMenuProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenModal: () => void;
}

export function FullscreenMenu({ isOpen, onClose, onOpenModal }: FullscreenMenuProps) {
  const start = useScroll((state) => state.start);
  const stop = useScroll((state) => state.stop);
  const lenis = useScroll((state) => state.lenis);

  useEffect(() => {
    if (isOpen) {
      stop();
    } else {
      start();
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

  const handleNavClick = (href: string) => {
    onClose();
    if (href.startsWith("#") && lenis) {
      const targetEl = document.querySelector(href);
      if (targetEl && targetEl instanceof HTMLElement) {
        lenis.scrollTo(targetEl);
      }
    }
  };

  return (
    <div className="fixed inset-0 z-[70] flex flex-col">
      {/* Backdrop */}
      <div onClick={onClose} className="absolute inset-0 bg-[#0f2f63] transition-opacity duration-300" />

      {/* Panel */}
      <div className="relative z-10 flex h-full w-full flex-col p-2 sm:p-3">
        <div className="flex h-full w-full flex-col rounded-[2rem] bg-[#0f2f63] p-6 sm:p-10 text-white">
          {/* Top Row */}
          <div className="flex items-center justify-between">
            <a href="#" className="flex items-center gap-2 text-base font-medium uppercase tracking-[0.2em] text-white">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="9" />
                <path d="M4.8 5.6A9 9 0 0 0 4.8 18.4" />
                <path d="M19.2 5.6a9 9 0 0 1 0 12.8" />
              </svg>
              <span>Baseline</span>
            </a>

            <button
              onClick={onClose}
              type="button"
              className="group grid h-10 w-10 place-items-center rounded-[62.5rem] bg-white/15 transition-colors hover:bg-white/25 border-none text-white cursor-pointer"
              aria-label="Close menu"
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

          {/* Center Nav Links */}
          <nav className="my-auto flex flex-col items-start gap-2 py-8" aria-label="Mobile Navigation Menu">
            {[
              { label: "Programs", href: "#programs" },
              { label: "Facilities", href: "#facilities" },
              { label: "Reviews", href: "#testimonials" },
              { label: "Contact", href: "#contact" },
            ].map((link) => (
              <button
                key={link.label}
                onClick={() => handleNavClick(link.href)}
                className="block text-[3rem] sm:text-[4.5rem] font-medium leading-none text-white transition-colors hover:text-[#5790e6] bg-transparent border-none cursor-pointer text-left"
                type="button"
              >
                {link.label}
              </button>
            ))}
          </nav>

          {/* Bottom Row */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5 border-t border-white/15 pt-8">
            <button
              onClick={() => {
                onClose();
                onOpenModal();
              }}
              type="button"
              className="inline-flex items-center gap-2 rounded-[62.5rem] bg-white px-7 py-3.5 text-sm font-medium uppercase tracking-wide text-[#0f2f63] transition-colors hover:bg-[#5790e6] hover:text-white cursor-pointer border-none"
            >
              <span>Book a Visit</span>
            </button>

            <div className="flex gap-5 text-sm text-white/70">
              <a href="#instagram" className="hover:text-white">Instagram</a>
              <a href="#x" className="hover:text-white">X</a>
              <a href="#youtube" className="hover:text-white">YouTube</a>
              <a href="#linkedin" className="hover:text-white">LinkedIn</a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
