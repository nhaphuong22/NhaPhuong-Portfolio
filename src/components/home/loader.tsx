"use client";

import { useEffect, useState } from "react";
import { useScroll } from "@/hooks/smooth-scroll/use-scroll";

const MIN_VISIBLE_MS = 1400;
const MAX_VISIBLE_MS = 2600;
const EXIT_MS = 850;

export function Loader({ onReady }: { onReady: () => void }) {
  const [showWordmark, setShowWordmark] = useState(false);
  const [fillProgress, setFillProgress] = useState(false);
  const [slideUp, setSlideUp] = useState(false);
  const [hidden, setHidden] = useState(false);
  const isEnableScroll = useScroll((state) => state.isEnableScroll);
  const start = useScroll((state) => state.start);
  const stop = useScroll((state) => state.stop);

  useEffect(() => {
    // Lock scroll initially
    stop();

    const t1 = setTimeout(() => setShowWordmark(true), 50);
    const t2 = setTimeout(() => setFillProgress(true), 120);

    const startTime = Date.now();
    const handleComplete = () => {
      const elapsed = Date.now() - startTime;
      const remaining = Math.max(0, MIN_VISIBLE_MS - elapsed);

      setTimeout(() => {
        start();
        setSlideUp(true);
        onReady();
        setTimeout(() => {
          setHidden(true);
        }, EXIT_MS);
      }, remaining);
    };

    if (document.readyState === "complete") {
      handleComplete();
    } else {
      window.addEventListener("load", handleComplete);
      const safetyTimer = setTimeout(handleComplete, MAX_VISIBLE_MS);
      return () => {
        window.removeEventListener("load", handleComplete);
        clearTimeout(safetyTimer);
        clearTimeout(t1);
        clearTimeout(t2);
      };
    }
  }, [onReady, start, stop]);

  if (hidden) return null;

  return (
    <div
      className={`fixed inset-0 z-[200] flex flex-col items-center justify-center gap-8 bg-[#0f2f63] text-white transition-transform duration-850 ease-[cubic-bezier(0.65,0,0.35,1)] ${
        slideUp ? "-translate-y-[105%]" : "translate-y-0"
      }`}
    >
      <div
        className={`flex items-center gap-2 text-2xl font-medium tracking-[0.2em] uppercase transition-all duration-800 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          showWordmark ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
        }`}
      >
        <svg
          width="28"
          height="28"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <circle cx="12" cy="12" r="9" />
          <path d="M4.8 5.6A9 9 0 0 0 4.8 18.4" />
          <path d="M19.2 5.6a9 9 0 0 1 0 12.8" />
        </svg>
        <span>Baseline</span>
      </div>

      <div className="relative h-[1px] w-[10rem] overflow-hidden rounded-[62.5rem] bg-white/20">
        <div
          className={`h-full w-full origin-left bg-white transition-transform duration-1280 ease-[cubic-bezier(0.65,0,0.35,1)] ${
            fillProgress ? "scale-x-100" : "scale-x-0"
          }`}
        />
      </div>
    </div>
  );
}
