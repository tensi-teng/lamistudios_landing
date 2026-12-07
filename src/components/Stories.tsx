import Image from "next/image";

const stories = [
  {
    tag: "For Individual",
    name: "Amaka Obi",
    role: "Bride",
    avatar: "/images/story-amaka.jpg",
    quote:
      "I booked a photographer and a videographer in one evening. Every moment of our wedding came back to us beautifully.",
  },
  {
    tag: "Company",
    name: "Tunde Bakare",
    role: "Brand Manager, Oak & Co",
    avatar: "/images/story-tunde.jpg",
    quote:
      "Our product launch needed stills and a film in under a week. Lami Studios sent a crew that simply got it.",
  },
  {
    tag: "Events",
    name: "Zainab Yusuf",
    role: "Event Planner",
    avatar: "/images/story-zainab.jpg",
    quote:
      "I no longer chase vendors for coverage. One request and I have a reliable team at every event I run.",
  },
];

export function Stories() {
  return (
    <section
      id="stories"
      className="scroll-mt-16 bg-[#f2f4f7] pb-20 pt-16 lg:pb-28 lg:pt-24"
    >
      <div className="mx-auto max-w-[1120px] px-5 lg:px-8">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary-light">
          Client Stories
        </p>
        <div className="mt-3 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <h2 className="font-medium leading-[1.05] tracking-[-0.02em]">
            <span className="block text-[30px] text-[#9d9d9d] lg:text-[38px]">
              Stories from those
            </span>
            <span className="block text-[38px] text-ink lg:text-[50px]">
              Making Moments
            </span>
          </h2>
          <div className="flex items-center gap-3 lg:pb-2">
            <div className="flex -space-x-3">
              {stories.map((s) => (
                <span
                  key={s.name}
                  className="relative h-9 w-9 overflow-hidden rounded-full ring-2 ring-[#f2f4f7]"
                >
                  <Image
                    src={s.avatar}
                    alt=""
                    fill
                    sizes="36px"
                    className="object-cover object-top"
                  />
                </span>
              ))}
            </div>
            <p className="text-[13px] leading-snug text-[#7b7b7b]">
              <span className="font-semibold text-ink">400+ moments</span>
              <br />
              captured this year
            </p>
          </div>
        </div>

        <ul className="mt-8 grid gap-4 lg:mt-10 lg:grid-cols-3">
          {stories.map((story) => (
            <li
              key={story.name}
              className="group relative flex flex-col overflow-hidden rounded-[22px] bg-white px-6 py-7 ring-1 ring-black/[0.03] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_28px_60px_-28px_rgba(37,27,77,0.4)] lg:px-7 lg:py-8"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-10 right-2 select-none font-serif text-[150px] leading-none text-primary/[0.06] transition-colors duration-300 group-hover:text-primary/[0.11]"
              >
                &rdquo;
              </span>

              <div className="relative flex items-center justify-between">
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-primary">
                  {story.tag}
                </p>
                <span className="flex gap-0.5 text-accent">
                  {Array.from({ length: 5 }, (_, i) => (
                    <StarIcon key={i} />
                  ))}
                </span>
              </div>

              <blockquote className="relative mt-5 text-[16px] italic leading-relaxed text-ink lg:text-[17px]">
                &ldquo;{story.quote}&rdquo;
              </blockquote>

              <div className="relative mt-auto flex items-center gap-3 pt-7">
                <span className="relative h-11 w-11 shrink-0 overflow-hidden rounded-full ring-2 ring-primary-soft">
                  <Image
                    src={story.avatar}
                    alt=""
                    fill
                    sizes="44px"
                    className="object-cover object-top"
                  />
                </span>
                <div>
                  <p className="text-[17px] font-semibold tracking-[-0.02em] text-navy">
                    {story.name}
                  </p>
                  <p className="mt-0.5 text-[11px] font-medium uppercase tracking-[0.12em] text-slate-mid">
                    {story.role}
                  </p>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

const StarIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="h-3 w-3">
    <path d="m12 17.3-6.2 3.7 1.6-7L2 9.2l7.1-.6L12 2l2.9 6.6 7.1.6-5.4 4.8 1.6 7z" />
  </svg>
);
