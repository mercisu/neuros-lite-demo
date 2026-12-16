import Image from "next/image";
import { MaskIcon } from "./ui";

const benefits = [
  ["Instant Access", "Begin exploring Neuros's full suite of features immediately"],
  ["No Commitments", "No credit card required, and you can cancel anytime"],
  ["Dedicated Support", "Our team is here to assist you every step of the way during your trial."],
];

export function TrialBanner() {
  return (
    <section id="trial" className="bg-n0 py-[60px] sm:px-8 sm:py-20">
      <div className="relative mx-auto max-w-[1204px] overflow-hidden bg-pr600 px-[30px] pt-8 pb-[60px] sm:rounded-[32px] sm:p-[60px]">
        {/* Decorative chart layer (Figma "Mask group", exported as one transparent PNG) */}
        <Image
          src="/figma/trial-bg.png"
          alt=""
          width={879}
          height={424}
          className="pointer-events-none absolute bottom-0 left-0 h-full max-h-[424px] w-auto max-w-none"
        />

        <div className="relative flex flex-wrap gap-10 lg:flex-nowrap">
          <div className="flex w-full flex-col items-start gap-10 lg:w-auto lg:max-w-[663px] lg:flex-1">
            <h2 className="font-display text-[38px] font-bold leading-[1.16] text-white sm:text-5xl">
              Experience the Future of Business Analytics with Neuros
            </h2>
            <a
              href="#demo-note"
              className="flex w-full items-center justify-center rounded-xl bg-linear-to-r from-white/25 to-white/50 px-8 py-4 font-display font-bold leading-6 text-white sm:w-auto"
            >
              <span className="px-2">Start your free trial</span>
              <MaskIcon src="/figma/icon-sparkle.svg" className="size-6 bg-white" />
            </a>
          </div>

          <ul className="flex w-full flex-col gap-5 lg:w-[381px] lg:shrink-0">
            {benefits.map(([title, text], i) => (
              <li
                key={title}
                className="flex items-center gap-3 rounded-2xl border border-white/20 bg-linear-to-r from-white/15 to-white/35 py-[7px] pr-[17px] pl-[7px] backdrop-blur-md"
              >
                <span className="flex w-12 shrink-0 self-stretch items-center justify-center rounded-xl bg-white/10">
                  <MaskIcon src={`/figma/trial-icon-${i + 1}.svg`} className="size-6 bg-white" />
                </span>
                <span className="leading-6">
                  <span className="block font-semibold text-white">{title}</span>
                  <span className="block text-white/70">{text}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
