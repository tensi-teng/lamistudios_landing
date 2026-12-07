"use client";

import Image from "next/image";
import {
  useEffect,
  useRef,
  useState,
  type ComponentType,
  type SVGProps,
} from "react";
import { Logo } from "./Logo";
import {
  BoltIcon,
  BuildingIcon,
  CameraIcon,
  ChevronDownIcon,
  CrewIcon,
  EventIcon,
  FilmIcon,
  HelpIcon,
  MailIcon,
  ProductIcon,
  VideoIcon,
} from "./icons";

type MenuItem = {
  label: string;
  description: string;
  href: string;
  icon: ComponentType<SVGProps<SVGSVGElement>>;
};

type Menu = {
  key: string;
  label: string;
  badge: string;
  badgeColor: string;
  badgeBg: string;
  iconBg: string;
  art: { src: string; alt: string; bg: string };
  items: MenuItem[];
};

const menus: Menu[] = [
  {
    key: "company",
    label: "Company",
    badge: "COMPANY",
    badgeColor: "#755AE2",
    badgeBg: "#F0EEFF",
    iconBg: "bg-[#F0EEFF] text-primary",
    art: {
      src: "/images/marquee-weddings.jpg",
      alt: "",
      bg: "bg-[linear-gradient(279deg,#F1EEFC_-38%,#FFFFFF_79%)]",
    },
    items: [
      {
        label: "About Us",
        description: "Why we started Lami Studios",
        href: "#mission",
        icon: CrewIcon,
      },
      {
        label: "Client Stories",
        description: "Moments our creatives have captured",
        href: "#stories",
        icon: HelpIcon,
      },
      {
        label: "Contact Us",
        description: "Talk to our bookings team",
        href: "#contact",
        icon: MailIcon,
      },
    ],
  },
  {
    key: "individuals",
    label: "For Individuals",
    badge: "FOR INDIVIDUALS",
    badgeColor: "#755AE2",
    badgeBg: "#F0EEFF",
    iconBg: "bg-[#F0EEFF] text-primary",
    art: {
      src: "/images/marquee-weddings.jpg",
      alt: "",
      bg: "bg-[#F8FAFB]",
    },
    items: [
      {
        label: "Photography Sessions",
        description: "Portraits, birthdays, graduations and more",
        href: "#services",
        icon: CameraIcon,
      },
      {
        label: "Videography",
        description: "Films and highlight reels of your day",
        href: "#services",
        icon: VideoIcon,
      },
      {
        label: "Event Coverage",
        description: "Weddings, parties and private celebrations",
        href: "#services",
        icon: EventIcon,
      },
      {
        label: "Instant Booking",
        description: "Match with an available creative fast",
        href: "#services",
        icon: BoltIcon,
      },
    ],
  },
  {
    key: "companies",
    label: "For Companies",
    badge: "FOR COMPANIES",
    badgeColor: "#09695E",
    badgeBg: "#E7F3F1",
    iconBg: "bg-teal-soft text-teal",
    art: {
      src: "/images/marquee-corporate.jpg",
      alt: "",
      bg: "bg-[#F8FAFB]",
    },
    items: [
      {
        label: "Brand & Product Shoots",
        description: "Campaign-ready visuals for your brand",
        href: "#services",
        icon: ProductIcon,
      },
      {
        label: "Corporate Events",
        description: "Conferences, launches and team events",
        href: "#services",
        icon: BuildingIcon,
      },
      {
        label: "Commercial Films",
        description: "Adverts, documentaries and social content",
        href: "#services",
        icon: FilmIcon,
      },
      {
        label: "Dedicated Crews",
        description: "A retained team that knows your brand",
        href: "#services",
        icon: CrewIcon,
      },
    ],
  },
];

/* Raven's glass: layered highlights over a heavy saturated blur. */
const GLASS: React.CSSProperties = {
  background: `linear-gradient(135deg, rgba(255,255,255,0.15), rgba(255,255,255,0.05)),
     radial-gradient(450px circle at 15% -10%, rgba(255,255,255,0.35), transparent 50%),
     radial-gradient(350px circle at 85% 15%, rgba(255,255,255,0.25), transparent 45%),
     linear-gradient(to bottom, rgba(255,255,255,0.08), rgba(255,255,255,0))`,
  WebkitBackdropFilter: "blur(40px) saturate(180%) contrast(1.1)",
  backdropFilter: "blur(40px) saturate(180%) contrast(1.1)",
};

export function Navbar() {
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [atTop, setAtTop] = useState(true);
  const [scrolling, setScrolling] = useState(false);
  const [hovering, setHovering] = useState(false);
  const barRef = useRef<HTMLDivElement>(null);
  const idleTimer = useRef<number | null>(null);

  // The bar hides once you stop scrolling mid-page, and comes back on
  // scroll, hover, or when you reach the top again.
  useEffect(() => {
    const onScroll = () => {
      setAtTop(window.scrollY === 0);
      setScrolling(true);
      if (idleTimer.current) clearTimeout(idleTimer.current);
      idleTimer.current = window.setTimeout(() => setScrolling(false), 1200);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (idleTimer.current) clearTimeout(idleTimer.current);
    };
  }, []);

  useEffect(() => {
    if (!openMenu) return;
    const onDown = (e: MouseEvent) => {
      if (barRef.current && !barRef.current.contains(e.target as Node)) {
        setOpenMenu(null);
      }
    };
    document.addEventListener("mousedown", onDown);
    return () => document.removeEventListener("mousedown", onDown);
  }, [openMenu]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const visible = mobileOpen || atTop || scrolling || hovering;
  const glass = !atTop && (scrolling || hovering);

  return (
    <>
      <header
        id="navbar"
        onMouseEnter={() => setHovering(true)}
        onMouseLeave={() => setHovering(false)}
        className={`fixed left-1/2 top-0 z-50 w-full max-w-[1200px] -translate-x-1/2 px-3 transition-all duration-500 ease-out lg:top-4 lg:px-0 ${
          visible
            ? "translate-y-0 opacity-100"
            : "pointer-events-none -translate-y-4 opacity-0"
        }`}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-8 border-b border-[#E8E2FD] transition-opacity duration-500 lg:border-b-0"
          style={{ opacity: glass || mobileOpen ? 0 : 1 }}
        />

        <nav aria-label="Primary" className="relative z-20 mt-[17px]">
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute inset-0 overflow-hidden rounded-full transition-all duration-500 ease-out ${
              glass ? "opacity-100" : "opacity-0"
            }`}
            style={mobileOpen ? { background: "white" } : GLASS}
          />

          <div
            ref={barRef}
            className={`relative z-30 w-full items-center justify-between rounded-2xl px-3 py-2 sm:rounded-3xl sm:px-4 sm:py-4 ${
              mobileOpen ? "hidden lg:flex" : "flex"
            }`}
          >
            <a href="#top" aria-label="Lami Studios home" className="pl-3 text-primary">
              <Logo height={28} />
            </a>

            <ul className="hidden items-center gap-8 lg:flex">
              {menus.map((menu) => {
                const isOpen = openMenu === menu.key;
                return (
                  <li key={menu.key} className="relative">
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenMenu(isOpen ? null : menu.key)}
                      className="group relative flex cursor-pointer items-center gap-2"
                    >
                      <span
                        className={`text-[12px] uppercase tracking-wide transition-all duration-300 group-hover:translate-x-0.5 group-hover:text-[#917BE8] ${
                          isOpen ? "font-bold" : "font-normal"
                        }`}
                        style={{ color: isOpen ? "#755AE2" : "#322665" }}
                      >
                        {menu.label}
                      </span>
                      <ChevronDownIcon
                        className={`ml-1 h-4 w-4 transition-transform duration-300 ${
                          isOpen ? "rotate-180" : ""
                        }`}
                        style={{ color: isOpen ? "#755AE2" : "#322665" }}
                      />
                    </button>

                    <Dropdown
                      menu={menu}
                      isOpen={isOpen}
                      onLinkClick={() => setOpenMenu(null)}
                    />
                  </li>
                );
              })}
            </ul>

            <div className="flex items-center justify-center gap-2">
              {!mobileOpen && (
                <a
                  href="#contact"
                  className="btn-primary rounded-full px-[17px] py-[9px] text-[12px] font-normal leading-5 text-white transition-transform hover:-translate-y-0.5"
                >
                  Book a Shoot
                </a>
              )}
              <button
                type="button"
                aria-label="Toggle menu"
                aria-expanded={mobileOpen}
                onClick={() => setMobileOpen((v) => !v)}
                className="p-2 text-primary transition-colors lg:hidden"
              >
                <MenuIcon />
              </button>
            </div>
          </div>
        </nav>
      </header>

      <MobileMenu open={mobileOpen} onClose={() => setMobileOpen(false)} />
    </>
  );
}

function Dropdown({
  menu,
  isOpen,
  onLinkClick,
}: {
  menu: Menu;
  isOpen: boolean;
  onLinkClick: () => void;
}) {
  return (
    <div
      className={`absolute left-1/2 top-full z-40 -translate-x-1/2 pt-5 transition-all duration-300 ease-out ${
        isOpen
          ? "visible translate-y-0 opacity-100"
          : "pointer-events-none invisible -translate-y-2 opacity-0"
      }`}
    >
      <div className="flex overflow-hidden rounded-[20px] bg-white shadow-[0_30px_70px_-24px_rgba(37,27,77,0.3)] ring-1 ring-black/[0.04]">
        <div className="w-[320px] p-4">
          <span
            className="mb-3 inline-block rounded-full px-[13px] py-[9px] text-[10px] font-bold leading-[140%]"
            style={{ color: menu.badgeColor, background: menu.badgeBg }}
          >
            {menu.badge}
          </span>
          <ul className="space-y-[2px]">
            {menu.items.map((item) => (
              <li key={item.label}>
                <a
                  href={item.href}
                  onClick={onLinkClick}
                  className="flex items-start gap-3 rounded-xl px-[9px] py-[11px] transition-colors hover:bg-[#F8FAFB]"
                >
                  <span
                    className={`flex h-10 w-10 min-w-10 items-center justify-center rounded-full ${menu.iconBg}`}
                  >
                    <item.icon className="h-[18px] w-[18px]" />
                  </span>
                  <span className="flex flex-1 flex-col pt-0.5">
                    <span className="text-[13px] font-semibold leading-[140%] text-black">
                      {item.label}
                    </span>
                    <span className="mt-0.5 text-[13px] italic text-slate-mid">
                      {item.description}
                    </span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className={`relative hidden w-[200px] shrink-0 ${menu.art.bg} xl:block`}>
          <Image
            src={menu.art.src}
            alt={menu.art.alt}
            fill
            sizes="200px"
            className="object-cover"
          />
        </div>
      </div>
    </div>
  );
}

/* Full-screen panel that drops from the top, with a two-level drill-down. */
function MobileMenu({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [section, setSection] = useState<string | null>(null);

  useEffect(() => {
    if (!open) setSection(null);
  }, [open]);

  const active = menus.find((m) => m.key === section) ?? null;

  return (
    <div
      className={`fixed inset-0 z-40 transition-all duration-300 ease-out lg:hidden ${
        open ? "visible opacity-100" : "invisible opacity-0"
      }`}
    >
      <div
        className={`absolute inset-0 flex h-svh transform flex-col bg-white transition-transform duration-300 ease-out ${
          open ? "translate-y-0" : "-translate-y-full"
        }`}
      >
        {active ? (
          <div className="animate-submenu flex flex-1 flex-col overflow-hidden">
            <div className="mb-6 flex items-center justify-between border-b border-[#EEEEEE] px-[29px] py-[20px]">
              <button
                type="button"
                onClick={() => setSection(null)}
                aria-label="Go back"
                className="flex items-center justify-center gap-3 rounded-lg p-1 transition-colors hover:bg-gray-100"
              >
                <ChevronDownIcon className="h-5 w-5 rotate-90 text-gray-700" />
                <span className="text-[18px] font-semibold uppercase tracking-wide text-[#2D2D2D]">
                  Back
                </span>
              </button>
              <button type="button" onClick={onClose} aria-label="Close menu">
                <CloseIcon />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-[29px] pb-32 pt-[21px]">
              <span
                className="mb-4 inline-block rounded-full px-[13px] py-[9px] text-[10px] font-bold leading-[140%]"
                style={{ color: active.badgeColor, background: active.badgeBg }}
              >
                {active.badge}
              </span>
              <div className="space-y-[13px]">
                {active.items.map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    onClick={onClose}
                    className="flex items-start gap-4 rounded-xl px-[9px] py-[13px] transition-colors hover:bg-gray-50"
                  >
                    <span
                      className={`flex h-10 w-10 min-w-10 items-center justify-center rounded-full ${active.iconBg}`}
                    >
                      <item.icon className="h-[18px] w-[18px]" />
                    </span>
                    <span className="flex flex-1 flex-col pt-0.5">
                      <span className="text-[13px] font-semibold leading-[140%] text-black">
                        {item.label}
                      </span>
                      <span className="mt-0.5 text-[13px] italic text-slate-mid">
                        {item.description}
                      </span>
                    </span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        ) : (
          <>
            <div className="mb-6 flex items-center justify-between border-b border-[#EEEEEE] px-[29px] py-[25px]">
              <span className="text-primary">
                <Logo height={28} />
              </span>
              <button type="button" onClick={onClose} aria-label="Close menu">
                <CloseIcon />
              </button>
            </div>

            <div className="flex-1 space-y-[13px] overflow-y-auto pb-32">
              {menus.map((menu) => (
                <button
                  key={menu.key}
                  type="button"
                  onClick={() => setSection(menu.key)}
                  className="flex w-full items-center justify-between px-[29px] py-[18px] transition-colors hover:bg-gray-50"
                >
                  <span className="text-[15px] font-semibold uppercase tracking-wide text-[#2D2D2D]">
                    {menu.label}
                  </span>
                  <ChevronDownIcon className="h-5 w-5 -rotate-90 text-gray-500" />
                </button>
              ))}

              <div className="px-[29px] pt-4">
                <a
                  href="#contact"
                  onClick={onClose}
                  className="btn-primary block rounded-full py-3.5 text-center text-[14px] font-semibold text-white"
                >
                  Book a Shoot
                </a>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

const MenuIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="h-6 w-6">
    <path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="round" />
  </svg>
);

const CloseIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="h-6 w-6 text-[#2D2D2D]">
    <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
  </svg>
);
