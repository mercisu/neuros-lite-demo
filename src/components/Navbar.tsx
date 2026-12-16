import { ChevronDown, Logo } from "./icons";
import { MobileMenu } from "./MobileMenu";
import { ThemeToggle } from "./ThemeToggle";

const mainLinks = [
  { label: "Features", href: "#features", dropdown: true },
  { label: "Case Studies", href: "#case-studies", dropdown: true },
  { label: "Pricing", href: "#faq" },
  { label: "Applications", href: "#applications" },
];

function GhostButton({ children }: { children: React.ReactNode }) {
  return (
    <a href="#trial" className="rounded-lg border border-pr300 text-center bg-n0 px-6 py-[11px] font-display text-sm font-bold text-pr600 backdrop-blur-md">
      {children}
    </a>
  );
}

function PrimaryButton({ children }: { children: React.ReactNode }) {
  return (
    <a href="#trial" className="rounded-lg bg-pr600 text-center px-6 py-3 font-display text-sm font-bold text-white">
      {children}
    </a>
  );
}

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 bg-n0 px-8">
      <div className="mx-auto max-w-[1204px] border-b border-n300">
        {/* Top menu: desktop only (Figma 1440 frame) */}
        <div className="hidden items-center justify-between pt-5 font-display text-sm leading-[18px] font-medium text-n600 xl:flex">
          <div className="flex gap-5">
            <a href="#demo-note" className="flex items-center gap-1">English <ChevronDown className="size-4" /></a>
            <a href="#demo-note">Support</a>
          </div>
          <div className="flex gap-5">
            <a href="#demo-note">Blog</a>
            <a href="#demo-note" className="flex items-center gap-1">About us <ChevronDown className="size-4" /></a>
          </div>
        </div>

        <div className="flex items-center justify-between py-2.5 sm:py-3.5 xl:py-5">
          <div className="flex items-center gap-10">
            <a href="#top" aria-label="Neuros home"><Logo className="h-8 w-auto" /></a>
            <nav className="hidden gap-8 font-display font-medium text-n800 xl:flex">
              {mainLinks.map((l) => (
                <a key={l.label} href={l.href} className="flex items-center gap-1">
                  {l.label}
                  {l.dropdown && <ChevronDown className="size-[18px]" />}
                </a>
              ))}
            </nav>
          </div>

          <div className="flex items-center gap-2">
            <ThemeToggle />
            <div className="hidden gap-2 sm:flex">
              <GhostButton>Get a demo</GhostButton>
              <PrimaryButton>Start your free trial</PrimaryButton>
            </div>
            {/* ponytail: native <details> for the mobile menu; Figma has no open state, so it's a plain list.
                Full desktop nav starts at 1280px: below that the labels wrap (QA #2). */}
            <MobileMenu className="group relative xl:hidden">
              <summary aria-label="Open menu" className="flex size-12 cursor-pointer list-none items-center justify-center rounded-lg text-n900 [&::-webkit-details-marker]:hidden">
                <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                  <path d="M4 7h16M4 12h16M4 17h16" className="group-open:hidden" />
                  <path d="M6 6l12 12M18 6L6 18" className="hidden group-open:block" />
                </svg>
              </summary>
              <nav className="absolute right-0 mt-2 flex w-64 flex-col gap-4 rounded-xl border border-n300 bg-n0 p-5 font-display font-medium text-n800 shadow-lg">
                {mainLinks.map((l) => <a key={l.label} href={l.href}>{l.label}</a>)}
                <div className="flex flex-col gap-2 pt-2 sm:hidden">
                  <GhostButton>Get a demo</GhostButton>
                  <PrimaryButton>Start your free trial</PrimaryButton>
                </div>
              </nav>
            </MobileMenu>
          </div>
        </div>
      </div>
    </header>
  );
}
