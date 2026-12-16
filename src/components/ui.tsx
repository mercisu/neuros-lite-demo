import { IconAI } from "./icons";

// Shared pieces used by more than one section (Figma components: Button text, Small eyebrow tag label)
export const btnBase = "inline-flex items-center justify-center gap-2 rounded-xl px-7 font-display font-bold";
export const btnPrimary = `${btnBase} bg-pr600 py-3 leading-6 text-white`;
export const btnOutline = `${btnBase} border bg-n0 py-[11px] text-n800`;

export function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <span className="flex items-center gap-2 rounded-[20px] border border-n400 bg-n0 px-3 py-[7px] text-base font-medium leading-[26px] text-n800 shadow-[0_10px_18px_rgba(58,76,146,0.1),0_2px_6px_rgba(44,58,114,0.05),0_0_1px_rgba(44,58,114,0.05)]">
      <IconAI className="size-5" />
      {children}
    </span>
  );
}

/** Single-color SVG drawn with CSS mask so it follows the theme color (bg-*). */
export function MaskIcon({ src, className }: { src: string; className: string }) {
  return (
    <span
      aria-hidden="true"
      className={`shrink-0 ${className}`}
      style={{ mask: `url(${src}) center / contain no-repeat`, WebkitMask: `url(${src}) center / contain no-repeat` }}
    />
  );
}
