"use client";

const testimonials = [
  {
    quote: "I added a level to my serve in one season. The coaching is detailed and it actually sticks.",
    name: "Priya Anand",
    role: "Performance Squad",
  },
  {
    quote: "Best courts in the city and a team that treats every member like a competitor.",
    name: "Lukas Brenner",
    role: "Adult Clinics",
  },
  {
    quote: "My daughter went from shy beginner to club champion. Worth every minute.",
    name: "Dana Okafor",
    role: "Parent, Junior Development",
  },
];

export function Testimonials() {
  return (
    <section id="testimonials" className="bg-white p-[5rem_1.5rem] sm:p-[6rem_2.5rem]">
      {/* Eyebrow */}
      <div className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.22em] text-[#717784]">
        <span className="h-[0.375rem] w-[0.375rem] rounded-[62.5rem] bg-[#2563c9]" />
        <span>What players say</span>
      </div>

      {/* Stacked Title */}
      <h2 className="mt-4 text-[3rem] font-medium leading-[0.95] tracking-[-0.02em] text-[#0a0a0a]">
        <span className="block overflow-hidden pb-[0.14em]">Loved by</span>
        <span className="block overflow-hidden pb-[0.14em]">the locker room</span>
      </h2>

      {/* Grid */}
      <ul className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-5 list-none p-0">
        {testimonials.map((item) => (
          <li
            key={item.name}
            className="flex h-full flex-col justify-between rounded-[1.5rem] bg-[#f4f4f4] p-[1.75rem] transition-transform duration-300 hover:-translate-y-2"
          >
            <span className="text-[2.25rem] leading-none text-[#2563c9]">“</span>
            <blockquote className="mt-4 text-lg leading-relaxed text-[#0a0a0a]">
              {item.quote}
            </blockquote>
            <figcaption className="mt-6 flex flex-col border-t border-[#e6e8ec] pt-4">
              <span className="font-medium text-[#0a0a0a]">{item.name}</span>
              <span className="text-sm italic text-[#717784]">{item.role}</span>
            </figcaption>
          </li>
        ))}
      </ul>
    </section>
  );
}
