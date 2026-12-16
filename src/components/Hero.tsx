import Image from "next/image";
import { Eyebrow, btnOutline, btnPrimary } from "./ui";

function PlayIcon() {
  return (
    <span className="flex size-[60px] shrink-0 items-center justify-center text-pr600">
      <svg viewBox="0 0 24 24" className="ml-1 size-8" fill="currentColor" aria-hidden="true">
        <path d="M7 4.5v15a1 1 0 0 0 1.5.86l12-7.5a1 1 0 0 0 0-1.72l-12-7.5A1 1 0 0 0 7 4.5z" />
      </svg>
    </span>
  );
}

export function Hero() {
  return (
    <section id="top" className="bg-n0 px-5 pt-[60px] pb-[60px] sm:px-8 sm:pt-28 sm:pb-20">
      <div className="mx-auto flex max-w-[1204px] flex-col items-center gap-8 sm:gap-[60px]">
        <div className="flex w-full max-w-[860px] flex-col items-center gap-10 text-center">
          <div className="flex flex-col items-center gap-5">
            <Eyebrow>
              {/* Figma mobile frame uses a shorter label */}
              <span className="sm:hidden">Generative Intelligence for Analysts</span>
              <span className="hidden sm:inline">Generative Business Intelligence for Analysts</span>
            </Eyebrow>
            <h1 className="font-display text-[38px] font-bold leading-[1.16] text-n1000 sm:text-5xl">
              Revolutionizing Business Decisions with AI-Powered Analytics
            </h1>
            <p className="px-5 leading-[1.6] text-n800 sm:px-20">
              Harnesses the power of artificial intelligence to transform your business data into actionable insights,
              propelling you to new heights of success
            </p>
          </div>

          <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
            <a href="#trial" className={btnPrimary}>
              Start your free trial
            </a>
            <a href="#demo-note" className={`${btnOutline} border-n400 text-sm leading-5 lg:text-base lg:leading-6`}>
              <svg viewBox="0 0 24 24" className="size-4" fill="currentColor" aria-hidden="true"><path d="M7 4.5v15a1 1 0 0 0 1.5.86l12-7.5a1 1 0 0 0 0-1.72l-12-7.5A1 1 0 0 0 7 4.5z" /></svg>
              Watch video
            </a>
          </div>
        </div>

        <div className="relative h-[267px] w-full overflow-hidden rounded-3xl border border-n300 bg-pr600 sm:h-[480px]">
          <Image src="/figma/hero-illustration.svg" alt="" fill priority className="object-cover" />
          <a href="#demo-note" aria-label="Watch introduce video (not available in this demo)" className="absolute top-1/2 left-1/2 flex -translate-x-1/2 -translate-y-1/2 items-center gap-3 rounded-[48px] bg-n0 p-3 ring-[12px] ring-white/30 sm:pr-6">
            <PlayIcon />
            <span className="hidden flex-col text-left sm:flex">
              <span className="text-xl font-semibold leading-8 text-n1000">Watch introduce video</span>
              <span className="flex items-center gap-2 leading-[26px]">
                <span className="text-n800">5 mins</span>
                <span className="size-1 rounded-full bg-n500" />
                <span className="font-medium text-pr600">Play video</span>
              </span>
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
