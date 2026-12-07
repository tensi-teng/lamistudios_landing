import Image from "next/image";

/**
 * The hero "holding phone": a cut-out hand anchored to the bottom-right that
 * bleeds past the section edge.
 */
export function PhoneStage() {
  return (
    <div className="pointer-events-none relative hidden h-full min-h-[660px] lg:block">
      {/* Glow pooled behind the handset. */}
      <div
        aria-hidden="true"
        className="absolute left-[8%] top-[14%] h-[460px] w-[460px] rounded-full bg-[radial-gradient(circle,rgba(117,90,226,0.18),rgba(117,90,226,0)_68%)] blur-[6px]"
      />

      {/* Pushed down and leaned left so the forearm crops off at the fold. */}
      <div className="absolute -right-12 -top-4 h-[132%] w-[122%] origin-bottom -rotate-[6deg] drop-shadow-[0_40px_60px_rgba(37,27,77,0.18)]">
        <Image
          src="/images/hero-phone.png"
          alt="A hand holding a phone with the Lami Studios camera open on a wedding shoot"
          fill
          priority
          sizes="640px"
          className="object-contain object-top"
        />
      </div>
    </div>
  );
}
