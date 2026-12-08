"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type ComponentType, type SVGProps } from "react";
import {
  ArrowRightIcon,
  BoltIcon,
  BuildingIcon,
  CameraIcon,
  CrewIcon,
  EventIcon,
  FilmIcon,
  ProductIcon,
  VideoIcon,
} from "./icons";

type Feature = {
  title: string;
  description: string;
  icon: ComponentType<SVGProps<SVGSVGElement>>;
};

type Tab = {
  label: string;
  image: string;
  imageAlt: string;
  features: Feature[];
};

const tabs: Tab[] = [
  {
    label: "For Individuals",
    image: "/images/camera-full.jpg",
    imageAlt: "A hand holding a professional camera, shown in full",
    features: [
      {
        title: "Photography Sessions",
        description:
          "Portraits, birthdays and graduations shot by photographers who fit your style.",
        icon: CameraIcon,
      },
      {
        title: "Videography",
        description:
          "Highlight reels and full-length films that let you relive the day, frame by frame.",
        icon: VideoIcon,
      },
      {
        title: "Event Coverage",
        description:
          "Weddings, parties and celebrations covered from the first guest to the last dance.",
        icon: EventIcon,
      },
      {
        title: "Instant Booking",
        description:
          "Tell us the date and the vibe; we match you with an available creative, no back and forth.",
        icon: BoltIcon,
      },
    ],
  },
  {
    label: "For Companies",
    image: "/images/hand-phone-video.png",
    imageAlt: "A hand holding a phone with the camera app recording a conference",
    features: [
      {
        title: "Brand & Product Shoots",
        description:
          "Campaign-ready stills for your launches, catalogues and social channels.",
        icon: ProductIcon,
      },
      {
        title: "Corporate Events",
        description:
          "Conferences, launches and team days documented by a crew that stays out of the way.",
        icon: BuildingIcon,
      },
      {
        title: "Commercial Films",
        description:
          "Adverts, documentaries and short-form content, from storyboard to final cut.",
        icon: FilmIcon,
      },
      {
        title: "Dedicated Crews",
        description:
          "Keep a team on retainer that already knows your brand, your people and your pace.",
        icon: CrewIcon,
      },
    ],
  },
];

const DESKTOP = "(min-width: 1024px)";

export function Services() {
  const sectionRef = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const mq = window.matchMedia(DESKTOP);
    const onScroll = () => {
      const el = sectionRef.current;
      if (!el || !mq.matches) return;
      const rect = el.getBoundingClientRect();
      const total = rect.height - window.innerHeight;
      if (total <= 0 || rect.top > 0 || rect.bottom < window.innerHeight) return;
      const progress = Math.min(0.999, Math.max(0, -rect.top / total));
      setActive(Math.floor(progress * tabs.length));
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const select = (index: number) => {
    const el = sectionRef.current;
    if (el && window.matchMedia(DESKTOP).matches) {
      const total = el.offsetHeight - window.innerHeight;
      const top = el.getBoundingClientRect().top + window.scrollY;
      window.scrollTo({
        top: top + (total * index) / tabs.length + (index ? 8 : 0),
        behavior: "smooth",
      });
    }
    setActive(index);
  };

  const tab = tabs[active];

  return (
    <section
      id="services"
      ref={sectionRef}
      className="relative scroll-mt-16 bg-white lg:h-[220vh] lg:scroll-mt-0"
    >
      <div className="relative overflow-hidden lg:sticky lg:top-0 lg:flex lg:h-screen lg:items-center">
        <div aria-hidden="true" className="ruler absolute inset-y-0 left-0 hidden w-3.5 lg:block" />

        <div className="mx-auto w-full max-w-[1240px] px-5 py-14 lg:grid lg:grid-cols-[190px_minmax(0,400px)_minmax(0,1fr)] lg:items-center lg:gap-10 lg:px-10 lg:py-0 lg:pt-[78px]">
          <div
            role="tablist"
            aria-label="Who we work with"
            className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 pb-4 lg:mx-0 lg:flex-col lg:gap-12 lg:overflow-visible lg:px-0 lg:pb-0"
          >
            {tabs.map((t, i) => {
              const isActive = i === active;
              return (
                <button
                  key={t.label}
                  role="tab"
                  type="button"
                  aria-selected={isActive}
                  onClick={() => select(i)}
                  className={`relative shrink-0 rounded-full px-5 py-3 text-xs font-semibold uppercase tracking-[0.08em] transition-colors lg:rounded-none lg:px-0 lg:py-0 lg:text-left ${
                    isActive
                      ? "bg-primary-soft text-primary lg:bg-transparent"
                      : "text-[#9d9d9d] hover:text-primary"
                  }`}
                >
                  {t.label}
                  <span
                    aria-hidden="true"
                    className={`absolute -bottom-2.5 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-primary lg:hidden ${
                      isActive ? "" : "hidden"
                    }`}
                  />
                  <span
                    aria-hidden="true"
                    className={`absolute right-full top-1/2 mr-3 hidden h-px w-[100vw] origin-right bg-primary transition-transform duration-500 lg:block ${
                      isActive ? "scale-x-100" : "scale-x-0"
                    }`}
                  />
                </button>
              );
            })}
          </div>

          <div
            key={`image-${active}`}
            className="animate-rise relative mt-5 h-[460px] overflow-hidden rounded-[28px] bg-gradient-to-b from-[#f4f1fd] to-[#fdf1ea] lg:mt-0 lg:h-[min(560px,68vh)] lg:rounded-[36px]"
          >
            <div className="absolute inset-3 lg:inset-5">
              <Image
                src={tab.image}
                alt={tab.imageAlt}
                fill
                sizes="(min-width: 1024px) 480px, 100vw"
                className={`object-contain object-center ${
                  tab.image.endsWith(".jpg") ? "mix-blend-multiply" : ""
                }`}
              />
            </div>
          </div>

          <div key={`features-${active}`} className="animate-rise mt-4 grid gap-4 sm:grid-cols-2 lg:mt-0 lg:gap-3">
            {tab.features.map((feature) => (
              <article
                key={feature.title}
                className="group/card relative flex min-h-[190px] flex-col overflow-hidden rounded-2xl bg-mist p-5 ring-1 ring-black/[0.03] transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-[0_24px_50px_-26px_rgba(37,27,77,0.45)] hover:ring-primary/15 lg:min-h-[min(254px,30vh)]"
              >
                <span
                  aria-hidden="true"
                  className="absolute -right-10 -top-10 h-24 w-24 rounded-full bg-primary/[0.07] opacity-0 transition-opacity duration-300 group-hover/card:opacity-100"
                />
                <span className="relative flex h-11 w-11 items-center justify-center rounded-full bg-white text-primary shadow-[0_6px_16px_-8px_rgba(37,27,77,0.3)] transition-colors duration-300 group-hover/card:bg-primary group-hover/card:text-white">
                  <feature.icon className="h-5 w-5" />
                </span>
                <h3 className="relative mt-auto pt-8 text-[19px] font-semibold text-ink lg:text-[17px]">
                  {feature.title}
                </h3>
                <p className="relative mt-1.5 text-[13.5px] leading-relaxed text-[#7b7b7b] lg:text-[13px]">
                  {feature.description}
                </p>
                <a href="#contact" className="group relative mt-3 inline-flex items-center gap-2 text-[13px] font-semibold text-primary">
                  Learn More
                  <span className="flex h-4 w-4 items-center justify-center rounded-full bg-primary text-white transition-transform group-hover:translate-x-1">
                    <ArrowRightIcon className="h-2.5 w-2.5" strokeWidth={2.5} />
                  </span>
                </a>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
