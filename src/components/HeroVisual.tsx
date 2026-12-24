import { existsSync } from "node:fs";
import { join } from "node:path";
import Image from "next/image";
import { profile } from "@/data/portfolio";

const photo = ["profile.jpg", "profile.jpeg", "profile.png", "profile.webp"].find((f) =>
  existsSync(join(process.cwd(), "public", f)),
);

const key = "text-sky";
const str = "text-mint";

/** Shows the portrait from /public (profile.jpg) if there is one, otherwise a code card. */
export default function HeroVisual() {
  return (
    <div className="relative mx-auto w-full max-w-md">
      <div aria-hidden className="beam absolute hidden lg:block -top-44 left-1/2 h-[42rem] w-[34rem] -translate-x-1/2" />
      {photo ? (
        <div className="photo-fade relative mx-auto aspect-[4/5] w-full max-w-sm overflow-hidden rounded-[2rem]">
          <Image
            src={`/${photo}`}
            alt={`Portrait of ${profile.name}`}
            fill
            preload
            sizes="(min-width: 1024px) 384px, 90vw"
            className="object-cover object-top"
          />
        </div>
      ) : (
        <div className="relative rounded-2xl border border-line bg-panel/95 shadow-2xl shadow-black/60">
          <p className="border-b border-line px-5 py-3.5 font-mono text-sm text-haze">developer.ts</p>
          <pre className="overflow-x-auto p-5 font-mono text-[0.82rem] leading-7 sm:text-sm sm:leading-8">
            <code>
              <span className="text-haze">const</span> developer = {"{"}
              {"\n  "}<span className={key}>name</span>: <span className={str}>&quot;{profile.shortName}&quot;</span>,
              {"\n  "}<span className={key}>base</span>: <span className={str}>&quot;Islamabad&quot;</span>,
              {"\n  "}<span className={key}>frontend</span>: [<span className={str}>&quot;React&quot;</span>, <span className={str}>&quot;Next.js&quot;</span>],
              {"\n  "}<span className={key}>backend</span>: [<span className={str}>&quot;Node&quot;</span>, <span className={str}>&quot;Express&quot;</span>],
              {"\n  "}<span className={key}>database</span>: <span className={str}>&quot;MySQL&quot;</span>,
              {"\n  "}<span className={key}>learning</span>: <span className={str}>&quot;ASP.NET&quot;</span>,
              {"\n  "}<span className={key}>openToWork</span>: <span className={str}>true</span>,
              {"\n"}{"}"};
            </code>
          </pre>
        </div>
      )}
    </div>
  );
}
