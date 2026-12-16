import { MaskIcon } from "./ui";

// Figma shows 10 logos at 1440, 8 at 810 and 4 at 420 (2, 3, 6, 7).
const logos = [
  "hidden sm:block",
  "",
  "",
  "hidden sm:block",
  "hidden sm:block",
  "",
  "",
  "hidden sm:block",
  "hidden lg:block",
  "hidden lg:block",
];

export function Partners() {
  return (
    <section className="bg-n0 px-5 pt-5 pb-[60px] sm:px-8 sm:pt-10">
      <div className="mx-auto flex max-w-[1204px] flex-col items-center gap-5">
        <p className="text-center leading-[1.6] text-n800/80">
          160,000+ customers in over 120 countries grow their businesses with Neuros
        </p>
        <ul className="grid w-full grid-cols-2 place-items-center gap-10 py-5 sm:grid-cols-4 lg:grid-cols-5">
          {logos.map((visibility, i) => (
            <li key={i} className={`w-full ${visibility}`}>
              <MaskIcon src={`/figma/partner-${i + 1}.svg`} className="mx-auto block h-12 w-[187px] max-w-full bg-n700" />
              <span className="sr-only">Partner logo {i + 1}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
