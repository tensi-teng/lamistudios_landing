import Image from "next/image";
import { Logo } from "./Logo";

const moments = [
  { label: "For Weddings", src: "/images/marquee-weddings.jpg", alt: "A photographer capturing a laughing couple" },
  { label: "For Brands", src: "/images/marquee-brands.jpg", alt: "A photographer shooting a product campaign" },
  { label: "For Concerts", src: "/images/marquee-concerts.jpg", alt: "A videographer filming a live concert" },
  { label: "For Corporate Events", src: "/images/marquee-corporate.jpg", alt: "A camera crew covering a corporate event" },
];

const stats = [
  { value: "400+", label: "Moments captured" },
  { value: "120", label: "Vetted creatives" },
  { value: "48hr", label: "Average turnaround" },
  { value: "4.9", label: "Average rating" },
];

const Em = ({ children }: { children: React.ReactNode }) => (
  <em className="font-semibold text-ink">{children}</em>
);

export function Mission() {
  return (
    <section id="mission" className="scroll-mt-16 bg-[#f2f4f7] pt-20 lg:pt-28">
      <div className="mx-auto flex max-w-[1120px] flex-col gap-6 px-5 lg:flex-row lg:gap-16 lg:px-8">
        <div className="text-primary lg:pt-1">
          <Logo height={34} />
        </div>
        <div className="max-w-[640px]">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary-light">
            Shaping how moments are captured
          </p>
          <p className="mt-5 text-[26px] leading-[1.35] text-[#8a8a8a] lg:text-[32px]">
            We are building the <Em>network</Em> that connects <Em>photographers,</Em>{" "}
            <Em>videographers</Em> and <Em>event crews</Em> to the people who need them, from
            intimate <Em>celebrations</Em> to <Em>large productions.</Em>
          </p>
        </div>
      </div>

      <div className="group relative mt-14 overflow-hidden lg:mt-20 [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)]">
        <ul className="animate-marquee flex w-max group-hover:[animation-play-state:paused]">
          {[...moments, ...moments, ...moments, ...moments].map((moment, i) => (
            <li
              key={`${moment.label}-${i}`}
              aria-hidden={i >= moments.length}
              className="relative mr-4 h-[300px] w-[220px] shrink-0 overflow-hidden rounded-[26px] lg:mr-5 lg:h-[360px] lg:w-[270px]"
            >
              <Image
                src={moment.src}
                alt={i < moments.length ? moment.alt : ""}
                fill
                sizes="270px"
                className="object-cover"
              />
              <span className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/60 to-transparent" />
              <span className="absolute bottom-5 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-black/45 px-3.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.1em] text-white backdrop-blur-sm">
                • {moment.label}
              </span>
            </li>
          ))}
        </ul>
      </div>

      <div className="mx-auto mt-16 max-w-[1120px] px-5 lg:mt-20 lg:px-8">
        <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-[24px] bg-line/60 lg:grid-cols-4">
        {stats.map((stat) => (
          <div key={stat.label} className="bg-[#f2f4f7] px-6 py-8 text-center">
            <dt className="sr-only">{stat.label}</dt>
            <dd>
              <span className="block text-[34px] font-semibold tracking-[-0.03em] text-navy lg:text-[40px]">
                {stat.value}
              </span>
              <span className="mt-1.5 block text-[12px] font-medium uppercase tracking-[0.12em] text-slate-mid">
                {stat.label}
              </span>
            </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
