import Image from "next/image";
import { Eyebrow, MaskIcon, btnOutline, btnPrimary } from "./ui";

const features = [
  {
    title: "AI-Driven Forecasts",
    text: "Harness the unmatched power of artificial intelligence with Neuros. Dive deep into predictive analytics, anticipate market trends, and stay steps ahead of your competition. Make informed decisions backed by data-driven insights",
  },
  {
    title: "Connect & Streamline",
    text: "Neuros seamlessly integrates with your favorite business tools, CRMs, and platforms. Experience a unified analytics platform that bridges the gaps in your data ecosystem, ensuring you have a holistic view of your operations",
  },
  {
    title: "Instant Insights",
    text: "In the fast-paced world of business, every second counts. Neuros processes data in real-time, ensuring you're always working with the most up-to-date information. React to changes as they happen and pivot your strategies instantly.",
  },
];

// Active card style from Figma "Function card/1" (first card, desktop only)
const activeCard =
  "lg:border-pr600 lg:shadow-[0_2px_6px_rgba(56,127,245,0.3),0_13px_12px_rgba(56,127,245,0.05),0_24px_15px_rgba(56,127,245,0.05),0_40px_16px_rgba(56,127,245,0.05),0_62px_17px_rgba(56,127,245,0.05)]";

export function Value() {
  return (
    <section id="features" className="bg-n0 px-5 py-[60px] sm:px-8 sm:pt-32 sm:pb-28">
      <div className="mx-auto flex max-w-[1204px] flex-col items-center gap-[60px]">
        <div className="flex max-w-[520px] flex-col items-center gap-8 text-center">
          <div className="flex flex-col items-center gap-4">
            <Eyebrow>Our strategies</Eyebrow>
            <h2 className="font-display text-[31px] font-bold leading-[1.16] tracking-[-0.01em] text-n1000 sm:text-[39px] sm:tracking-normal">
              Improve your Continuous Design Data workflow
            </h2>
            <p className="px-5 leading-[1.6] text-n800/80">
              Specify helps you gain control of your design system across teams and products.
            </p>
          </div>
          <div className="flex gap-3">
            <a href="#trial" className={btnPrimary}>Get a demo</a>
            <a href="#demo-note" className={`${btnOutline} border-pr300 leading-6`}>Research</a>
          </div>
        </div>

        <div className="flex w-full flex-col gap-10">
          <ul className="grid gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3 lg:gap-6">
            {features.map((f, i) => (
              <li
                key={f.title}
                className={`flex flex-col gap-2 rounded-xl border border-transparent bg-n0 px-5 py-4 ${i === 0 ? activeCard : ""} ${i === 2 ? "sm:col-span-2 lg:col-span-1" : ""}`}
              >
                <h3 className="flex items-center gap-3 font-semibold leading-[1.6] text-n1000">
                  <MaskIcon src={`/figma/value-icon-${i + 1}.svg`} className="size-6 bg-n900" />
                  {f.title}
                </h3>
                {/* Figma clips to 3 lines; the full-width card on tablet shows all of it */}
                <p className={`line-clamp-3 leading-[1.6] text-n800/80 ${i === 2 ? "sm:line-clamp-none lg:line-clamp-3" : ""}`}>
                  {f.text}
                </p>
              </li>
            ))}
          </ul>

          <div className="relative hidden h-[480px] overflow-hidden rounded-3xl border border-n300 bg-[linear-gradient(135deg,#809ff0,#4c62c5)] lg:block">
            <Image src="/figma/value-illustration.png" alt="Analytics chart preview" fill className="object-cover" sizes="1204px" />
          </div>
        </div>
      </div>
    </section>
  );
}
