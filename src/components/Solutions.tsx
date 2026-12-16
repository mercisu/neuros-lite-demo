import { Eyebrow, MaskIcon } from "./ui";

const solutions = [
  ["Predictive Power", "Harness Neuros's advanced AI algorithms to anticipate market shifts, forecast trends, and make data-driven decisions that propel your business forward.", "Finance, Retail, E-commerc"],
  ["Connect with Ease", "Integrate Neuros with your existing tools and platforms for a unified analytics experience. From CRMs to ERPs, we've got you covered.", "Tech, Healthcare, Manufacturing"],
  ["Visualize Your Success", "Craft bespoke dashboards that resonate with your brand's goals. With drag-and-drop functionalities, visualizing your data has never been this easy.", "Marketing, Sales, Operations"],
  ["Stay Updated, Always", "With Neuros's real-time data processing, you're always in the know. Make decisions based on the latest data and stay ahead of the curve.", "E-commerce, Logistics, Supply Chain"],
  ["Your Data's Safe Haven", "Rest easy knowing your data is protected with Neuros's top-tier security protocols. From encryption to access controls, we prioritize your data's safety.", "Finance, Healthcare, Legal"],
  ["Collaborate and Conquer", "Work together seamlessly with Neuros's collaborative features. Share insights, annotate charts, and drive collective growth.", "Design, Development, Project Management"],
  ["Simplicity Meets Power", "Neuros offers an intuitive interface that's easy to navigate, ensuring you spend less time figuring things out and more time analyzing.", "All Industries"],
  ["Let AI Do the Heavy Lifting", "Receive automated insights and recommendations tailored to your business needs. Let Neuros's AI guide your strategies.", "Retail, Marketing, Sales"],
  ["Collaborate and Conquer", "Whether you're a startup or an enterprise, Neuros scales with you. Experience robust analytics solutions that adapt to your growth.", "Startups, SMEs, Enterprises"],
];

export function Solutions() {
  return (
    <section id="applications" className="bg-n0 px-5 pt-32 pb-28 sm:px-8">
      <div className="mx-auto flex max-w-[1204px] flex-col items-center gap-[60px]">
        <div className="flex max-w-[800px] flex-col items-center gap-4 text-center">
          <Eyebrow>Applications</Eyebrow>
          <h2 className="font-display text-[39px] font-bold leading-[1.16] text-n1000">Insights and predictions made easy</h2>
          <p className="px-5 leading-[1.6] text-n800/80">
            Advanced business intelligence tools enhance efficiency across your entire operation. By predicting future
            revenue and dissecting marketing effectiveness, these tools provide you with the critical insights needed for
            informed decision-making.
          </p>
        </div>

        <div className="relative w-full pb-20">
          <ul className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {solutions.map(([title, text, field], i) => (
              <li key={i} className="flex h-[258px] flex-col gap-4 rounded-xl border border-n400 bg-n0 p-8">
                <MaskIcon src={`/figma/solution-icon-${i + 1}.svg`} className="size-8 bg-n900" />
                <div className="flex flex-col gap-1">
                  <h3 className="font-display text-xl font-bold leading-[1.42] text-n1000">{title}</h3>
                  <p className="line-clamp-3 leading-[1.6] text-n800/80">{text}</p>
                </div>
                <p className="text-sm leading-[1.4] text-pr600">{field}</p>
              </li>
            ))}
          </ul>
          {/* Figma "Mark overlay": fades the last row out and holds the button */}
          <div className="absolute inset-x-0 bottom-0 flex h-[263px] items-end justify-center bg-linear-to-b from-transparent to-n0 to-70% px-6">
            <a href="#demo-note" className="rounded-xl border border-n400 bg-n0/10 px-7 py-[11px] font-display text-sm font-bold leading-5 text-n900 backdrop-blur-md">
              Explore more application
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
