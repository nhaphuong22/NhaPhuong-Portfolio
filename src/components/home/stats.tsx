"use client";

const stats = [
  { val: "24", label: "Certified coaches" },
  { val: "12", label: "Championship courts" },
  { val: "9K+", label: "Members training" },
  { val: "15", label: "Years on the baseline" },
];

export function Stats() {
  return (
    <section className="mt-3 rounded-[2rem] bg-[#0f2f63] p-[5rem_1.5rem] sm:p-[5rem_2.5rem] text-white">
      {/* Eyebrow */}
      <div className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.22em] text-white/70">
        <span className="h-[0.375rem] w-[0.375rem] rounded-[62.5rem] bg-[#5790e6]" />
        <span>By the numbers</span>
      </div>

      {/* Stacked Title */}
      <h2 className="mt-4 text-[3rem] font-medium leading-[0.95] tracking-[-0.02em] text-white">
        <span className="block overflow-hidden pb-[0.14em]">A club that</span>
        <span className="block overflow-hidden pb-[0.14em]">keeps score</span>
      </h2>

      {/* Grid */}
      <dl className="mt-16 grid grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-12">
        {stats.map((item) => (
          <div key={item.label} className="flex flex-col border-t border-white/20 pt-[1.25rem]">
            <dt className="sr-only">{item.label}</dt>
            <dd className="text-[3.75rem] sm:text-[4.5rem] font-medium leading-none">{item.val}</dd>
            <dd className="mt-[0.75rem] text-sm text-white/65">{item.label}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
