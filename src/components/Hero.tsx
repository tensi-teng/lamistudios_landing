import Image from "next/image";
import { PhoneStage } from "./PhoneStage";

export function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden bg-[#f7f8fa] pt-16 lg:pt-[78px]"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -left-[20%] top-[18%] h-[120%] w-[70%] rotate-[18deg] rounded-[45%] bg-white/70" />
        <div className="absolute -right-[10%] -top-[40%] h-[110%] w-[60%] -rotate-[24deg] rounded-[45%] bg-white/60" />
        <div className="absolute left-[30%] top-[55%] h-[80%] w-[60%] rotate-[8deg] rounded-[50%] bg-[#f3f4f8]/80" />
      </div>

      <div className="relative mx-auto grid max-w-[1120px] items-center px-5 lg:min-h-[700px] lg:grid-cols-[1.08fr_0.92fr] lg:px-8">
        <div className="pb-2 pt-10 text-center lg:pb-24 lg:pt-6 lg:text-left">
          <h1 className="font-medium leading-[0.98] tracking-[-0.03em]">
            <span className="block text-[34px] text-[#a9a9a9] sm:text-[44px] lg:text-[72px]">
              Capturing <br className="hidden lg:block" />
              those who
            </span>
            <span className="mt-1 block text-[42px] font-semibold text-navy sm:text-[56px] lg:mt-0 lg:text-[72px]">
              Make Moments<span className="text-accent">.</span>
            </span>
          </h1>

          <p className="mx-auto mt-4 max-w-[420px] text-[16px] leading-relaxed text-[#6f6f6f] lg:mx-0 lg:mt-5 lg:max-w-[400px] lg:text-[18px]">
            Lami Studios connects you with trusted photographers,{" "}
            <span className="text-[#a3a3a3]">
              videographers and event coverage crews
            </span>
          </p>

          <div className="mt-8 flex flex-col items-center gap-5 lg:mt-10 lg:flex-row lg:gap-8">
            <a
              href="#services"
              className="btn-primary w-[180px] rounded-full py-3.5 text-center text-[15px] font-semibold text-white shadow-[0_14px_30px_-12px_rgba(117,90,226,0.7)] transition-transform hover:-translate-y-0.5 lg:w-auto lg:px-7"
            >
              Get Started
            </a>
            <a
              href="#contact"
              className="text-[15px] font-medium text-primary underline-offset-4 hover:underline"
            >
              Contact Us
            </a>
          </div>
        </div>

        {/* Mobile: left hand, phone leaning left, dashboard on the screen. */}
        <div className="relative -ml-8 mt-1 h-[460px] lg:hidden">
          <Image
            src="/images/hero-hand-tilt.png"
            alt="A left hand holding a tilted phone showing the Lami Studios dashboard"
            fill
            priority
            sizes="420px"
            className="object-contain object-left-bottom"
          />
        </div>

        <PhoneStage />
      </div>

      <svg
        aria-hidden="true"
        viewBox="0 0 1440 70"
        preserveAspectRatio="none"
        className="absolute inset-x-0 -bottom-[2px] h-8 w-full text-white lg:h-[70px]"
      >
        <path d="M0 70V34Q720 -30 1440 34V70Z" fill="currentColor" />
      </svg>
    </section>
  );
}
