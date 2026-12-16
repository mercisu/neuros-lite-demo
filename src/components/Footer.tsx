import { Logo } from "./icons";
import { MaskIcon } from "./ui";

const columns: [string, string[]][] = [
  ["About Neuros", ["Company Overview", "Careers", "Press & Media", "Testimonials"]],
  ["Resources", ["Blog", "Help Center", "Webinars & Events", "Case Studies"]],
  ["Support & Contact", ["Contact Us", "Technical Support", "Feedback", "Community Forum"]],
  ["Connect", ["Instagram", "Facebook", "Twitter / X", "Linkedin"]],
];

export function Footer() {
  return (
    <footer className="bg-n0 px-5 pt-[60px] pb-10 sm:px-8 sm:pt-20">
      <div className="mx-auto max-w-[1204px]">
        <div className="flex flex-col gap-[60px] pb-[60px] sm:pb-28">
          <div className="flex items-center gap-5">
            <Logo className="h-8 w-auto shrink-0" />
            <span className="h-px flex-1 bg-n300" />
          </div>
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
            {columns.map(([title, links]) => (
              <div key={title} className="flex flex-col gap-4">
                <h3 className="font-display font-bold leading-[1.2] text-n900">{title}</h3>
                <ul className="flex flex-col gap-2 font-display font-medium leading-5 text-n800">
                  {links.map((l, i) => (
                    <li key={l}>
                      <a href="#demo-note" className="flex w-fit items-center gap-1">
                        {title === "Connect" && <MaskIcon src={`/figma/social-${i + 1}.svg`} className="size-[18px] bg-n900" />}
                        {l}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-6 border-t border-n300 py-5 sm:justify-between">
          <p className="text-sm leading-[1.4] text-n700">©2026 Neuros · All rights reserved.</p>
          <nav className="flex gap-6 font-display text-sm font-medium leading-[18px] text-n800">
            <a href="#demo-note">Terms of use</a>
            <a href="#demo-note">Privacy policy</a>
            <a href="#demo-note">Security</a>
          </nav>
        </div>

        <p id="demo-note" className="border-t border-n300 pt-5 text-sm leading-[1.6] text-n700">
          Demo site, not a real product. Built from the Figma Community design{" "}
          <a className="underline" href="https://www.figma.com/community/file/1297441219263679519">Neuros Lite</a> by Khoa (JAK),{" "}
          <a className="underline" href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>. Sign-up, video and footer pages are
          not part of this demo.{" "}
          <a className="underline" href="https://github.com/mercisu/neuros-lite-demo">Source on GitHub</a>
        </p>
      </div>
    </footer>
  );
}
