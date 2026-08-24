"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { useScroll } from "@/hooks/smooth-scroll/use-scroll";

const collectionSlides = [
  {
    img: "https://api.getlayers.ai/storage/v1/object/public/public/assets/baseline-88535e4000/2.webp",
    brand: "Baseline Pro",
    title: "Featured Gear",
    cta: "Shop the kit →",
    alt: "Player driving a backhand on a hard court",
  },
  {
    img: "https://api.getlayers.ai/storage/v1/object/public/public/assets/baseline-88535e4000/3.webp",
    brand: "Court Series",
    title: "Summer Drop",
    cta: "View the line →",
    alt: "Player stretching for a forehand on clay",
  },
  {
    img: "https://api.getlayers.ai/storage/v1/object/public/public/assets/baseline-88535e4000/5.webp",
    brand: "Academy Kit",
    title: "Junior Range",
    cta: "Browse juniors →",
    alt: "Player set in a ready stance on clay",
  },
];

interface HeroProps {
  isReady: boolean;
  onOpenModal: () => void;
  onOpenMenu: () => void;
}

export function Hero({ isReady, onOpenModal, onOpenMenu }: HeroProps) {
  const [collectionIdx, setCollectionIdx] = useState(0);
  const [fadeSlide, setFadeSlide] = useState(true);
  const [parallaxY, setParallaxY] = useState(0);
  const lenis = useScroll((state) => state.lenis);

  useEffect(() => {
    if (!lenis) return;
    const handleScroll = () => {
      const heroEl = document.getElementById("hero-section");
      if (!heroEl) return;
      const rect = heroEl.getBoundingClientRect();
      const progress = Math.min(Math.max(-rect.top / rect.height, 0), 1);
      setParallaxY(progress * 12);
    };

    lenis.on("scroll", handleScroll);
    return () => {
      lenis.off("scroll", handleScroll);
    };
  }, [lenis]);

  useEffect(() => {
    if (!isReady) return;
    const timer = setInterval(() => {
      setFadeSlide(false);
      setTimeout(() => {
        setCollectionIdx((prev) => (prev + 1) % collectionSlides.length);
        setFadeSlide(true);
      }, 200);
    }, 3800);
    return () => clearInterval(timer);
  }, [isReady]);

  const currentSlide = collectionSlides[collectionIdx];

  return (
    <section
      id="hero-section"
      className="relative isolate flex min-h-[36rem] h-[calc(100svh-1rem)] sm:h-[calc(100svh-1.5rem)] w-full flex-col overflow-hidden rounded-[2rem] bg-[#0f2f63] text-white"
    >
      {/* Background Parallax Image Plate */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div
          className="absolute inset-x-0 -top-[16%] h-[132%] w-full transition-transform duration-75 ease-out"
          style={{ transform: `translateY(${parallaxY}%)` }}
        >
          <Image
            src="https://api.getlayers.ai/storage/v1/object/public/public/assets/baseline-88535e4000/hero/hero-court.webp"
            alt="Player lunging for a shot on a hard court"
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0f2f63]/65 via-[#0f2f63]/35 to-[#0f2f63]/75" />
        </div>
      </div>

      {/* Header */}
      <header className="relative z-10 flex items-center justify-between p-[1.5rem_1.5rem_0] sm:p-[2rem_2.5rem_0] text-xs text-white">
        <nav className="flex items-center gap-6 sm:gap-8" aria-label="Main Navigation">
          <a href="#programs" className="text-white/90 transition-colors hover:text-white font-medium">
            Programs & Coaches
          </a>
          <a href="#facilities" className="text-white/90 transition-colors hover:text-white font-medium">
            Club & Events
          </a>
        </nav>

        <div className="flex items-center gap-4 sm:gap-6">
          <a href="#" className="flex items-center gap-2 text-sm sm:text-base font-medium uppercase tracking-[0.2em]">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="9" />
              <path d="M4.8 5.6A9 9 0 0 0 4.8 18.4" />
              <path d="M19.2 5.6a9 9 0 0 1 0 12.8" />
            </svg>
            <span>BASELINE</span>
          </a>

          <button
            onClick={onOpenModal}
            className="hidden text-white uppercase tracking-wider hover:underline sm:inline-block cursor-pointer font-medium text-xs"
            type="button"
          >
            Book a Visit
          </button>

          <button
            onClick={onOpenMenu}
            className="grid h-10 w-10 place-items-center rounded-[62.5rem] bg-white/15 backdrop-blur-md transition-colors hover:bg-white/25 border-none cursor-pointer text-white"
            type="button"
            aria-label="Open menu"
          >
            <div className="flex w-4 flex-col gap-[5px]">
              <div className="h-[1px] w-full bg-white" />
              <div className="h-[1px] w-full bg-white" />
            </div>
          </button>
        </div>
      </header>

      {/* Hero Title */}
      <div className="mt-2 px-[1.5rem] sm:px-[2.5rem] pt-2">
        <h1 className="m-0 text-[11.5vw] sm:text-[11vw] font-medium uppercase leading-[0.85] tracking-[-0.02em] text-white">
          <div className="block">
            <span className="inline-block overflow-hidden pb-[0.14em] mr-[0.22em]">
              <span
                className={`inline-block transition-all duration-[1100ms] ease-[cubic-bezier(0.16,1,0.3,1)] ${
                  isReady ? "translate-y-0 opacity-100" : "translate-y-[115%] opacity-0"
                }`}
              >
                OWN
              </span>
            </span>
            <span className="inline-block overflow-hidden pb-[0.14em]">
              <span
                className={`inline-block transition-all duration-[1100ms] ease-[cubic-bezier(0.16,1,0.3,1)] delay-[140ms] ${
                  isReady ? "translate-y-0 opacity-100" : "translate-y-[115%] opacity-0"
                }`}
              >
                THE
              </span>
            </span>
          </div>
          <div className="block">
            <span className="inline-block overflow-hidden pb-[0.14em]">
              <span
                className={`inline-block transition-all duration-[1100ms] ease-[cubic-bezier(0.16,1,0.3,1)] delay-[280ms] ${
                  isReady ? "translate-y-0 opacity-100" : "translate-y-[115%] opacity-0"
                }`}
              >
                COURT
              </span>
            </span>
          </div>
        </h1>
      </div>

      {/* Bottom Cluster */}
      <div className="mt-auto flex flex-col gap-6 p-[0_1.5rem_2rem] sm:flex-row sm:items-end sm:justify-between sm:p-[0_2.5rem_2.5rem]">
        <p className="m-0 text-[2.4rem] font-medium uppercase leading-[0.95] tracking-[-0.02em] text-white/85">
          <span className="block overflow-hidden pb-[0.14em]">
            <span
              className={`inline-block transition-all duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)] ${
                isReady ? "translate-y-0 opacity-100" : "translate-y-[115%] opacity-0"
              }`}
              style={{ transitionDelay: "350ms" }}
            >
              Show Up,
            </span>
          </span>
          <span className="block overflow-hidden pb-[0.14em]">
            <span
              className={`inline-block transition-all duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)] ${
                isReady ? "translate-y-0 opacity-100" : "translate-y-[115%] opacity-0"
              }`}
              style={{ transitionDelay: "460ms" }}
            >
              Level Up
            </span>
          </span>
        </p>

        <div className="flex items-end gap-4">
          {/* Collection Slider Card */}
          <div
            className={`hidden md:flex w-[16rem] flex-col gap-3 transition-all duration-900 ease-[cubic-bezier(0.16,1,0.3,1)] ${
              isReady ? "translate-y-0 opacity-100" : "translate-y-7 opacity-0"
            }`}
            style={{ transitionDelay: "650ms" }}
          >
            <div className="rounded-[1.5rem] border border-white/15 bg-white/10 p-3 shadow-lg backdrop-blur-md">
              <div
                className={`flex items-center gap-3 transition-all duration-350 ease-out ${
                  fadeSlide ? "scale-100 translateY-0 opacity-100" : "scale-[0.96] translateY-4 opacity-0"
                }`}
              >
                <div className="relative h-[3.5rem] w-[3.5rem] flex-shrink-0 overflow-hidden rounded-xl">
                  <Image src={currentSlide.img} alt={currentSlide.alt} fill sizes="3.5rem" className="object-cover" />
                </div>
                <div className="flex flex-col overflow-hidden text-xs">
                  <span className="font-medium uppercase tracking-wide text-[0.7rem]">{currentSlide.brand}</span>
                  <span className="uppercase opacity-80 text-[0.7rem]">{currentSlide.title}</span>
                  <a href="#shop" className="mt-1 text-[0.65rem] text-white underline">
                    {currentSlide.cta}
                  </a>
                </div>
              </div>
            </div>

            {/* Dots */}
            <div className="flex items-center justify-center gap-2">
              {collectionSlides.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCollectionIdx(idx)}
                  className="flex items-center p-[0.375rem] border-none bg-transparent cursor-pointer"
                  type="button"
                  aria-label={`Slide ${idx + 1}`}
                >
                  <span
                    className={`h-[0.375rem] rounded-[62.5rem] transition-all duration-300 ${
                      idx === collectionIdx ? "w-[1.25rem] bg-white" : "w-[0.375rem] bg-white/40"
                    }`}
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Membership Card */}
          <article
            className={`flex w-full max-w-[20rem] sm:max-w-[15rem] items-stretch gap-3 rounded-[1.5rem] border border-white/15 bg-white/10 p-3 shadow-lg backdrop-blur-md transition-all duration-900 ease-[cubic-bezier(0.16,1,0.3,1)] ${
              isReady ? "translate-y-0 opacity-100" : "translate-y-7 opacity-0"
            }`}
            style={{ transitionDelay: "780ms" }}
          >
            <div className="flex flex-1 flex-col justify-between">
              <span className="text-[1.875rem] font-medium leading-none">9K+</span>
              <div className="my-1 flex items-center">
                {["#5790e6", "#c2e029", "#0b6e97", "#ffffff"].map((bg, idx) => (
                  <div
                    key={idx}
                    className={`h-[1.25rem] w-[1.25rem] rounded-[62.5rem] border border-[#0f2f63]/40 ${
                      idx > 0 ? "-ml-2" : ""
                    }`}
                    style={{ backgroundColor: bg }}
                  />
                ))}
              </div>
              <span className="text-[0.65rem] opacity-80">Members on court</span>
            </div>

            <div className="relative aspect-[3/4] w-[4rem] flex-shrink-0 overflow-hidden rounded-xl">
              <Image
                src="https://api.getlayers.ai/storage/v1/object/public/public/assets/baseline-88535e4000/1.webp"
                alt="Player waiting to return on a clay court"
                fill
                sizes="4rem"
                className="object-cover"
              />
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
