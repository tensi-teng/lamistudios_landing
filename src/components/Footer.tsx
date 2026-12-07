"use client";

import { useState } from "react";
import { Logo } from "./Logo";
import { CameraIcon, HelpIcon, MailIcon, PhoneIcon } from "./icons";

type FooterLink = { label: string; href: string; soon?: boolean };

const columns: { title: string; links: FooterLink[] }[] = [
  {
    title: "For Individuals",
    links: [
      { label: "Photography Sessions", href: "#services" },
      { label: "Videography", href: "#services" },
      { label: "Event Coverage", href: "#services" },
      { label: "Instant Booking", href: "#services" },
      { label: "Gift a Shoot", href: "#services", soon: true },
    ],
  },
  {
    title: "For Companies",
    links: [
      { label: "Brand & Product Shoots", href: "#services" },
      { label: "Corporate Events", href: "#services" },
      { label: "Commercial Films", href: "#services" },
      { label: "Dedicated Crews", href: "#services" },
      { label: "Content Retainers", href: "#services", soon: true },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About Us", href: "#mission" },
      { label: "Client Stories", href: "#stories" },
      { label: "Join as a Creative", href: "#contact" },
      { label: "Careers", href: "#contact", soon: true },
    ],
  },
  {
    title: "Support",
    links: [
      { label: "Contact Us", href: "#contact" },
      { label: "FAQs", href: "#contact" },
      { label: "Help Center", href: "#contact", soon: true },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Terms Of Service", href: "#" },
      { label: "Privacy Policy", href: "#" },
      { label: "Booking Policy", href: "#" },
    ],
  },
];

const bookingTabs = [
  {
    label: "Individuals",
    title: "Book your next shoot now.",
    body: "Tell us the date and the occasion and we will match you with a creative.",
  },
  {
    label: "Companies",
    title: "Brief us on your next production.",
    body: "Share your brief and get a crew and a quote put together for your team.",
  },
];

export function Footer() {
  const [tab, setTab] = useState(0);

  return (
    <footer className="bg-night text-white">
      <section className="relative overflow-hidden rounded-b-[28px] bg-gradient-to-b from-[#141216] via-[#1a1524] to-[#2a2046] px-5 py-24 text-center lg:rounded-b-[40px] lg:py-36">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 h-[560px] w-[860px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(ellipse,rgba(117,90,226,0.28),rgba(117,90,226,0)_65%)] blur-[10px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 left-1/2 h-[320px] w-[520px] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse,rgba(242,153,74,0.14),rgba(242,153,74,0)_65%)]"
        />
        <div className="relative">
          <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-white/50 lg:text-xs">
            Photography • Videography • Event Coverage
          </p>
          <h2 className="mt-6 font-medium leading-[1.08] tracking-[-0.02em]">
            <span className="text-cta-gradient block text-[36px] lg:text-[60px]">Ready to Capture</span>
            <span className="block text-[40px] font-semibold lg:text-[68px]">Your Moments?</span>
          </h2>
          <p className="mx-auto mt-6 max-w-[430px] text-[15px] leading-relaxed text-white/55">
            Simplify how you find, book and work with creatives. Want Lami Studios behind your next shoot?
          </p>
          <div className="mt-9 flex items-center justify-center gap-3">
            <a
              href="#services"
              className="btn-primary rounded-full px-7 py-3.5 text-sm font-semibold text-white shadow-[0_18px_40px_-14px_rgba(117,90,226,0.8)] transition-transform hover:-translate-y-0.5"
            >
              Get Started
            </a>
            <a
              href="#contact"
              className="rounded-full bg-white/10 px-7 py-3.5 text-sm font-semibold text-white ring-1 ring-white/15 transition-colors hover:bg-white/20"
            >
              Contact Us
            </a>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-[1120px] px-5 pt-16 lg:px-8 lg:pt-24">
        <Logo height={36} className="text-white" />
        <nav aria-label="Footer" className="mt-10 grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 lg:grid-cols-5">
          {columns.map((column) => (
            <div key={column.title}>
              <h3 className="text-xs font-semibold uppercase tracking-[0.06em]">{column.title}</h3>
              <ul className="mt-5 space-y-4">
                {column.links.map((link) => (
                  <li key={link.label}>
                    {link.soon ? (
                      <span className="text-[13px] text-white/30">{link.label}</span>
                    ) : (
                      <a href={link.href} className="text-[13px] text-white/75 transition-colors hover:text-white">
                        {link.label}
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>

        <div id="contact" className="mt-16 grid scroll-mt-24 gap-10 lg:grid-cols-[1.5fr_1fr_1fr] lg:gap-12">
          <div className="rounded-2xl bg-white/[0.06] p-2">
            <div role="tablist" aria-label="Booking type" className="flex gap-1">
              {bookingTabs.map((t, i) => (
                <button
                  key={t.label}
                  role="tab"
                  type="button"
                  aria-selected={i === tab}
                  onClick={() => setTab(i)}
                  className={`rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
                    i === tab ? "bg-white/15 text-white" : "text-white/50 hover:text-white"
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>
            <div className="mt-2 flex items-center gap-5 rounded-xl bg-night/60 p-5">
              <span className="flex h-[84px] w-[84px] shrink-0 items-center justify-center rounded-xl bg-white text-primary">
                <CameraIcon className="h-9 w-9" />
              </span>
              <div>
                <p className="max-w-[220px] text-[17px] font-semibold leading-snug">{bookingTabs[tab].title}</p>
                <p className="mt-1.5 max-w-[250px] text-[13px] leading-relaxed text-white/55">{bookingTabs[tab].body}</p>
              </div>
            </div>
          </div>

          <ul className="space-y-6 text-sm font-semibold lg:border-l lg:border-white/10 lg:pl-10">
            <li>
              <a href="mailto:hello@lamistudios.com" className="flex items-center gap-4 hover:text-primary-light">
                <MailIcon className="h-5 w-5" />
                hello@lamistudios.com
              </a>
            </li>
            <li>
              <a href="tel:+2348000000000" className="flex items-center gap-4 hover:text-primary-light">
                <PhoneIcon className="h-5 w-5" />
                0800 000 0000
              </a>
            </li>
            <li className="flex items-center gap-4">
              <HelpIcon className="h-5 w-5" />
              FAQS
            </li>
          </ul>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.06em]">Come say hi...</h3>
            <p className="mt-5 max-w-[240px] text-[13px] font-semibold italic leading-relaxed text-white/85">
              Lami Studios, Lekki Phase 1, Lagos, Nigeria
            </p>
          </div>
        </div>

        <div className="mt-14 border-t border-white/10 pt-8 text-xs text-white/40">
          © {new Date().getFullYear()} Lami Studios. All rights reserved.
        </div>
      </div>

      <div
        aria-hidden="true"
        className="mt-6 select-none overflow-hidden whitespace-nowrap text-center text-[19vw] font-semibold leading-[0.8] tracking-[-0.04em] text-white/[0.04]"
      >
        <span className="block translate-y-[18%]">Lami Studios</span>
      </div>
    </footer>
  );
}
