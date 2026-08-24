"use client";

const programs = [
  {
    index: "01",
    name: "Junior Development",
    desc: "Fundamentals, footwork, and match play for ages 6–14.",
    href: "#junior",
  },
  {
    index: "02",
    name: "Performance Squad",
    desc: "High-volume training for competitive and ranked players.",
    href: "#performance",
  },
  {
    index: "03",
    name: "Adult Clinics",
    desc: "Small-group sessions to sharpen technique and fitness.",
    href: "#adult",
  },
  {
    index: "04",
    name: "Private Coaching",
    desc: "One-to-one sessions tailored to your goals and schedule.",
    href: "#private",
  },
];

export function Programs() {
  return (
    <section id="programs" className="bg-[#f4f4f4] p-[6rem_1.5rem] sm:p-[6rem_2.5rem]">
      {/* Eyebrow */}
      <div className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.22em] text-[#717784]">
        <span className="h-[0.375rem] w-[0.375rem] rounded-[62.5rem] bg-[#2563c9]" />
        <span>Training programs</span>
      </div>

      {/* Stacked Title */}
      <h2 className="mt-4 text-[3rem] font-medium leading-[0.95] tracking-[-0.02em] text-[#0a0a0a]">
        <span className="block overflow-hidden pb-[0.14em]">Built for</span>
        <span className="block overflow-hidden pb-[0.14em]">every level</span>
      </h2>

      {/* List */}
      <ul className="mt-14 list-none p-0">
        {programs.map((item) => (
          <li key={item.index}>
            <a
              href={item.href}
              className="group flex items-center gap-6 border-t border-[#e6e8ec] py-[1.75rem] text-inherit no-underline transition-colors last:border-b hover:bg-white/50 focus-visible:bg-white"
            >
              <span className="w-[2.5rem] text-sm font-medium text-[#717784] flex-shrink-0">
                {item.index}
              </span>
              <div className="flex flex-1 flex-col">
                <span className="text-[1.5rem] sm:text-[1.875rem] font-medium leading-tight text-[#0a0a0a]">
                  {item.name}
                </span>
                <span className="mt-1 text-sm text-[#717784]">{item.desc}</span>
              </div>
              <div className="ml-auto grid h-[2.75rem] w-[2.75rem] flex-shrink-0 place-items-center rounded-[62.5rem] border border-[#e6e8ec]">
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="opacity-55 transition-all duration-300 group-hover:translate-x-2 group-hover:opacity-100"
                >
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </div>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
