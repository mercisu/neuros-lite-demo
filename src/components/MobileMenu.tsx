"use client";

import { useEffect, useRef } from "react";

// Native <details> menu, plus the three ways people expect it to close:
// tapping a link, pressing Esc, tapping outside.
export function MobileMenu({ className, children }: { className?: string; children: React.ReactNode }) {
  const ref = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    const close = (e: MouseEvent | KeyboardEvent) => {
      const menu = ref.current;
      if (!menu?.open) return;
      const target = e.target as Element;
      const shouldClose =
        e instanceof KeyboardEvent ? e.key === "Escape" : !menu.contains(target) || !!target.closest("nav a");
      if (shouldClose) menu.open = false;
    };
    document.addEventListener("click", close);
    document.addEventListener("keydown", close);
    return () => {
      document.removeEventListener("click", close);
      document.removeEventListener("keydown", close);
    };
  }, []);

  return (
    <details ref={ref} className={className}>
      {children}
    </details>
  );
}
