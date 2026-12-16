"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";

const reviews = [
  ["In healthcare, data accuracy is paramount. Neuros ensures we have real-time analytics, leading to improved patient care.", "Aiden Z. Lee", "Operations Lead"],
  ["From the intuitive interface to top-tier customer support, Neuros has exceeded all our expectations.", "Linda F.", "Marketing Manager"],
  ["The seamless integrations and customizable dashboards make Neuros an indispensable tool for our business operations.", "Rajesh K. Patel", "CTO"],
  ["Project management is smoother with Neuros. Its dashboards provide a clear view of progress and areas of improvement.", "Nathan D. Hall", "Project Lead"],
  ["Neuros's real-time data has been crucial in refining our products. Its collaborative features ensure our team is always aligned.", "Naomi K. Johnson", "Product Manager"],
  ["Real-time data processing with Neuros has changed how we make decisions. It's a must-have tool for modern businesses.", "Michael O. Lopez", "Operations Director"],
  ["The seamless integrations and customizable dashboards make Neuros an indispensable tool for our business operations.", "Rajesh K. Patel", "CTO"],
  ["Financial forecasting is complex, but Neuros has simplified it for us. Its predictive analytics are second to none.", "Isaac L. Kim", "Chief Financial Officer"],
  ["The seamless integrations and customizable dashboards make Neuros an indispensable tool for our business.", "Raj K.", "CTO"],
];

export function Testimonials() {
  const row = useRef<HTMLUListElement>(null);

  // Figma shows the row centered on the middle card, with cards cut off at both edges.
  useEffect(() => {
    const el = row.current;
    if (el) el.scrollLeft = (el.scrollWidth - el.clientWidth) / 2;
  }, []);

  return (
    <section id="case-studies" className="flex flex-col items-center gap-12 bg-n0 pt-[60px] sm:pt-32 sm:pb-28">
      <div className="flex max-w-[800px] flex-col items-center gap-4 px-5 text-center sm:px-8">
        <h2 className="font-display text-[31px] font-bold leading-[1.16] text-n1000 sm:text-[39px]">The Neuros Experience</h2>
        <p className="px-5 leading-[1.6] text-n800/80">
          At Neuros, we pride ourselves on delivering top-notch AI-driven business analytics. But don&apos;t just take our
          word for it. Hear what our satisfied users have to say.
        </p>
      </div>

      <ul
        ref={row}
        className="flex w-full snap-x snap-mandatory gap-4 overflow-x-auto px-5 [scrollbar-width:none] sm:gap-6"
      >
        {reviews.map(([quote, name, role], i) => (
          <li
            key={i}
            className="flex h-[524px] w-[352px] shrink-0 snap-center flex-col items-center gap-5 rounded-[20px] border border-n400 bg-n0 px-10 py-8 text-center sm:w-[400px]"
          >
            {/* Figma keeps an empty 48px logo slot at the top of each card */}
            <div className="h-12" />
            <blockquote className="flex flex-1 items-center text-xl font-medium leading-[1.58] text-n1000">{quote}</blockquote>
            <div className="flex flex-col items-center gap-4">
              <Image src="/figma/avatar.png" alt="" width={32} height={32} className="rounded-full" />
              <div className="leading-[1.6]">
                <p className="font-semibold text-n900">{name}</p>
                <p className="text-n800">{role}</p>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
