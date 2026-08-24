"use client";

import Image from "next/image";

export function Facilities() {
  return (
    <section
      id="facilities"
      className="relative z-10 -mt-[2.5rem] rounded-[2rem] bg-white p-[4rem_1.5rem_5rem] sm:p-[4rem_2.5rem_5rem]"
    >
      <div className="grid grid-cols-1 items-end gap-10 md:grid-cols-2">
        {/* Intro Column */}
        <div className="max-w-[24rem]">
          <div className="relative h-16 w-16 overflow-hidden rounded-[1.5rem]">
            <Image
              src="https://api.getlayers.ai/storage/v1/object/public/public/assets/baseline-88535e4000/3.webp"
              alt="Player stretching for a forehand on clay"
              fill
              sizes="4rem"
              className="object-cover"
            />
          </div>

          <h2 className="mt-6 text-[3rem] font-medium leading-[0.95] tracking-[-0.02em] text-[#0a0a0a]">
            <span className="block overflow-hidden pb-[0.14em]">Tour Our</span>
            <span className="block overflow-hidden pb-[0.14em]">World-Class</span>
            <span className="block overflow-hidden pb-[0.14em]">Courts</span>
          </h2>

          <p className="mt-6 max-w-[20rem] text-sm leading-relaxed text-[#717784]">
            Reserve a court for focused practice, squad drills, or private sessions — and train in the same conditions you&apos;ll compete in.
          </p>
        </div>

        {/* Court Cards Column */}
        <div className="flex items-end gap-5">
          {/* Tile 1: Redline Clay */}
          <figure className="group relative aspect-[3/4] flex-1 cursor-pointer overflow-hidden rounded-[1.5rem] bg-[#f4f4f4]">
            <Image
              src="https://api.getlayers.ai/storage/v1/object/public/public/assets/baseline-88535e4000/1.webp"
              alt="Player on the baseline of an outdoor clay court"
              fill
              sizes="(max-width: 768px) 50vw, 25vw"
              className="object-cover transition-transform duration-400 ease-out group-hover:scale-[1.03]"
            />
            <figcaption className="absolute inset-x-3 bottom-3 flex flex-col rounded-xl bg-[#0f2f63]/40 p-[0.75rem_1rem] text-white backdrop-blur-md">
              <span className="text-sm font-medium">Redline Clay</span>
              <span className="mt-[0.15rem] text-[0.65rem] opacity-85">
                A fast outdoor clay court tuned for long, physical rallies.
              </span>
            </figcaption>
          </figure>

          {/* Tile 2: Harbor Court */}
          <figure className="group relative aspect-[3/4] flex-1 cursor-pointer overflow-hidden rounded-[1.5rem] bg-[#f4f4f4] mb-8">
            <Image
              src="https://api.getlayers.ai/storage/v1/object/public/public/assets/baseline-88535e4000/4.webp"
              alt="Player following through on a blue hard court"
              fill
              sizes="(max-width: 768px) 50vw, 25vw"
              className="object-cover transition-transform duration-400 ease-out group-hover:scale-[1.03]"
            />
            <figcaption className="absolute inset-x-3 bottom-3 flex flex-col rounded-xl bg-[#0b6e97]/55 p-[0.75rem_1rem] text-white backdrop-blur-md">
              <span className="text-sm font-medium">Harbor Court</span>
              <span className="mt-[0.15rem] text-[0.65rem] opacity-85">
                A sheltered hard court built for precision and night play.
              </span>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
