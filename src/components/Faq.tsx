import { ChevronDown } from "./icons";
import { Eyebrow } from "./ui";

const faqs = [
  [
    "What is Neuros and how does it differ from other analytics platforms?",
    "Neuros is an AI-powered business analytics platform designed to provide real-time insights, predictive analytics, and seamless integrations with various tools. Unlike traditional analytics platforms, Neuros harnesses the power of artificial intelligence to offer more accurate forecasts, customizable dashboards, and a user-friendly interface tailored for businesses of all sizes.",
  ],
  // ponytail: Figma only writes the first answer; the rest reuse demo copy until real answers exist
  ["How does the AI-driven predictive analytics feature work?", "Neuros learns from your historical data to spot patterns and project trends, then updates its forecasts as new data arrives."],
  ["Is my data secure with Neuros?", "Yes. Data is encrypted in transit and at rest, and access controls let you decide who sees what."],
  ["Can I integrate Neuros with other tools and platforms I currently use?", "Neuros connects to common CRMs, ERPs and data warehouses, so your existing tools feed one dashboard."],
  ["How is the pricing structured for Neuros? Are there any hidden fees?", "Plans are billed per workspace with no hidden fees. You can start with a free trial and no credit card."],
  ["I'm new to business analytics. Does Neuros offer any support or tutorials?", "Yes. Guided tutorials, a help center and our support team are available from your first day."],
];

export function Faq() {
  return (
    <section id="faq" className="bg-n0 px-5 py-[60px] sm:px-8 sm:pt-32 sm:pb-28">
      <div className="mx-auto flex max-w-[1204px] flex-wrap gap-12 lg:flex-nowrap">
        <div className="flex w-full flex-col items-start gap-4 pr-10 sm:w-[476px] sm:shrink-0">
          <Eyebrow>FAQ</Eyebrow>
          <h2 className="font-display text-[39px] font-bold leading-[1.16] text-n1000">Frequently asked questions</h2>
          <p className="pr-6 leading-[1.6] text-n800/80">
            Explore our frequently asked questions to learn more about Neuros’s features, security, integration
            capabilities, and more
          </p>
        </div>

        <div className="flex w-full flex-col gap-6 lg:w-[680px]">
          {faqs.map(([q, a], i) => (
            // Native exclusive accordion: same `name` = only one open at a time.
            // Bottom line is an inset shadow: like Figma's inside stroke, it adds no height.
            <details key={q} name="faq" open={i === 0} className="group shadow-[inset_0_-1px_0_var(--n200)] open:shadow-[inset_0_-1px_0_var(--n400)]">
              <summary className="flex cursor-pointer list-none gap-4 pr-5 pb-6 [&::-webkit-details-marker]:hidden">
                <span className="w-1 shrink-0 self-stretch py-1.5">
                  <span className="block h-full rounded-sm bg-pr600" />
                </span>
                <span className="flex-1 font-display text-xl font-bold leading-7 text-n1000">{q}</span>
                <ChevronDown className="mt-0.5 size-6 shrink-0 text-n800 transition-transform group-open:rotate-180" />
              </summary>
              <p className="pr-5 pb-5 leading-[1.6] text-n800">{a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
