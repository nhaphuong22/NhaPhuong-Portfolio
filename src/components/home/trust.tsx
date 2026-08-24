"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { useScroll } from "@/hooks/smooth-scroll/use-scroll";

const coachSlides = [
  {
    headline: ["Expert", "Result-", "Driven", "Coaching"],
    img: "https://api.getlayers.ai/storage/v1/object/public/public/assets/baseline-88535e4000/5.webp",
    name: "Marco Vidal",
    role: "Head Coach",
    alt: "Head coach set in a ready stance on clay",
  },
  {
    headline: ["Sharper", "Faster", "Stronger", "Player"],
    img: "https://api.getlayers.ai/storage/v1/object/public/public/assets/baseline-88535e4000/4.webp",
    name: "Elena Sokolova",
    role: "Performance Coach",
    alt: "Performance coach following through on a serve",
  },
  {
    headline: ["Future", "Champions", "Start", "Here"],
    img: "https://api.getlayers.ai/storage/v1/object/public/public/assets/baseline-88535e4000/1.webp",
    name: "James Okoro",
    role: "Juniors Lead",
    alt: "Juniors lead waiting to return on clay",
  },
];

export function Trust() {
  const [slideIdx, setSlideIdx] = useState(0);
  const [fadeImg, setFadeImg] = useState(true);
  const [scrollProgress, setScrollProgress] = useState(0.5);
  const lenis = useScroll((state) => state.lenis);

  useEffect(() => {
    if (!lenis) return;
    const handleScroll = () => {
      const trustEl = document.getElementById("trust-section");
      if (!trustEl) return;
      const rect = trustEl.getBoundingClientRect();
      const winH = window.innerHeight;
      if (rect.top < winH && rect.bottom > 0) {
        const prog = (winH - rect.top) / (winH + rect.height);
        setScrollProgress(prog);
      }
    };

    lenis.on("scroll", handleScroll);
    return () => {
      lenis.off("scroll", handleScroll);
    };
  }, [lenis]);

  const changeSlide = (newIdx: number) => {
    setFadeImg(false);
    setTimeout(() => {
      setSlideIdx(newIdx);
      setFadeImg(true);
    }, 150);
  };

  const activeSlide = coachSlides[slideIdx];

  // Parallax offsets
  const p0 = -3 + scrollProgress * 6;
  const p1 = 3 - scrollProgress * 6;
  const p2 = -2 + scrollProgress * 6;
  const p3 = 4 - scrollProgress * 7;

  return (
    <section
      id="trust-section"
      className="relative isolate overflow-hidden bg-white p-[4rem_1.5rem] sm:p-[5rem_2.5rem]"
    >
      {/* Top Badges Row */}
      <div className="relative z-20 flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
        <div className="flex h-[7rem] w-[7rem] sm:h-[8rem] sm:w-[8rem] flex-shrink-0 flex-col items-center justify-center rounded-[62.5rem] bg-[#f4f4f4] text-center">
          <span className="text-2xl font-medium">100%</span>
          <span className="max-w-[7em] text-[0.6rem] leading-tight text-[#717784]">
            Coaching built around your game
          </span>
        </div>

        <article className="flex max-w-[28rem] items-start gap-4 sm:gap-5 rounded-[1.5rem] bg-[#f4f4f4] p-5 sm:p-6">
          <div className="flex-shrink-0 rounded-xl bg-white px-4 py-2 text-xl font-medium">#01</div>
          <div className="flex flex-col gap-1">
            <h3 className="text-lg font-medium text-[#0a0a0a]">Trusted by serious players</h3>
            <p className="text-xs leading-relaxed text-[#717784]">
              From first-timers to nationally ranked juniors, players train here because the progress shows up on the scoreboard.
            </p>
          </div>
        </article>
      </div>

      {/* Oversized Ghost Heading */}
      <h2 className="pointer-events-none select-none relative z-0 mx-auto mt-12 max-w-[88rem] text-center text-[8.2vw] font-medium uppercase leading-[1.02] tracking-[-0.02em]">
        <div className="flex w-full justify-between">
          <span className="inline-block overflow-hidden pb-[0.12em] align-bottom">
            <span
              className="inline-block text-[#d7dae1] transition-transform duration-100 ease-out"
              style={{ transform: `translateX(${p0}%)` }}
            >
              {activeSlide.headline[0]}
            </span>
          </span>
          <span className="inline-block overflow-hidden pb-[0.12em] align-bottom">
            <span
              className="inline-block text-[#d7dae1] transition-transform duration-100 ease-out"
              style={{ transform: `translateX(${p1}%)` }}
            >
              {activeSlide.headline[1]}
            </span>
          </span>
        </div>
        <div className="flex w-full justify-between">
          <span className="inline-block overflow-hidden pb-[0.12em] align-bottom">
            <span
              className="inline-block text-[#0a0a0a] transition-transform duration-100 ease-out"
              style={{ transform: `translateX(${p2}%)` }}
            >
              {activeSlide.headline[2]}
            </span>
          </span>
          <span className="inline-block overflow-hidden pb-[0.12em] align-bottom">
            <span
              className="inline-block text-[#d7dae1] transition-transform duration-100 ease-out"
              style={{ transform: `translateX(${p3}%)` }}
            >
              {activeSlide.headline[3]}
            </span>
          </span>
        </div>
      </h2>

      {/* Center Coach Card */}
      <div className="relative z-10 mx-auto mt-8 w-[13rem] sm:w-[16rem] sm:-mt-[12vw]">
        <figure className="relative aspect-[3/4] overflow-hidden rounded-[1.5rem] bg-[#2563c9] shadow-2xl rotate-6">
          <Image
            src={activeSlide.img}
            alt={activeSlide.alt}
            fill
            sizes="16rem"
            className={`object-cover transition-opacity duration-400 ease-out ${
              fadeImg ? "opacity-100" : "opacity-0"
            }`}
          />
          <figcaption className="absolute inset-x-3 bottom-3 flex flex-col rounded-xl bg-[#0f2f63]/40 p-[0.5rem_0.75rem] text-white backdrop-blur-md">
            <span className="text-sm font-medium">{activeSlide.name}</span>
            <span className="text-[0.65rem] opacity-80">{activeSlide.role}</span>
          </figcaption>
        </figure>
      </div>

      {/* Controls Row */}
      <div className="relative z-20 mt-12 sm:mt-16 flex items-center justify-between">
        <button
          onClick={() => changeSlide((slideIdx - 1 + coachSlides.length) % coachSlides.length)}
          className="grid h-12 w-12 sm:h-14 sm:w-14 place-items-center rounded-[62.5rem] border border-[#e6e8ec] bg-transparent text-[#0a0a0a] transition-all hover:border-[#0a0a0a] cursor-pointer"
          type="button"
          aria-label="Previous coach"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="-scale-x-100">
            <path d="M5 12h14M13 6l6 6-6 6" />
          </svg>
        </button>

        <div className="flex items-center gap-2">
          {coachSlides.map((_, idx) => (
            <button
              key={idx}
              onClick={() => changeSlide(idx)}
              className="flex items-center p-[0.375rem] border-none bg-transparent cursor-pointer"
              type="button"
              aria-label={`Coach ${idx + 1}`}
            >
              <span
                className={`h-[0.375rem] rounded-[62.5rem] transition-all duration-300 ${
                  idx === slideIdx ? "w-[1.25rem] bg-[#0a0a0a]" : "w-[0.375rem] bg-[#d7dae1]"
                }`}
              />
            </button>
          ))}
        </div>

        <button
          onClick={() => changeSlide((slideIdx + 1) % coachSlides.length)}
          className="grid h-12 w-12 sm:h-14 sm:w-14 place-items-center rounded-[62.5rem] border border-[#0a0a0a] bg-[#0a0a0a] text-white transition-all hover:bg-[#0f2f63] hover:border-[#0f2f63] cursor-pointer"
          type="button"
          aria-label="Next coach"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <path d="M5 12h14M13 6l6 6-6 6" />
          </svg>
        </button>
      </div>
    </section>
  );
}
