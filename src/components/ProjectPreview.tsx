import Image from "next/image";
import type { Project } from "@/data/portfolio";

const attendance = [
  [1, 1, 1, 0, 1],
  [1, 1, 1, 1, 1],
  [1, 0, 1, 1, 1],
  [1, 1, 1, 1, 0],
];

function School() {
  return (
    <div className="flex h-full">
      <div className="hidden w-32 shrink-0 space-y-1 border-r border-line p-3 text-sm text-haze sm:block">
        <p className="rounded-md px-2.5 py-1.5">Students</p>
        <p className="rounded-md bg-mint/15 px-2.5 py-1.5 text-mint">Attendance</p>
        <p className="rounded-md px-2.5 py-1.5">Academics</p>
      </div>
      <div className="flex-1 p-5">
        <p className="font-semibold">Attendance</p>
        <div className="mt-4 grid grid-cols-[1fr_repeat(5,1.75rem)] items-center gap-x-2 gap-y-3 text-center text-sm">
          <span />
          {["Mon", "Tue", "Wed", "Thu", "Fri"].map((d) => (
            <span key={d} className="text-xs text-haze">{d}</span>
          ))}
          {attendance.map((row, i) => (
            <div key={i} className="contents">
              <span className="mr-4 h-2.5 rounded-full bg-line" style={{ width: `${88 - i * 11}%` }} />
              {row.map((present, d) => (
                <span
                  key={d}
                  className={`mx-auto size-5 rounded-md ${present ? "bg-mint/80" : "border border-haze/50"}`}
                />
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function Expenses() {
  return (
    <div className="flex h-full flex-col p-5">
      <div className="flex items-center justify-between">
        <p className="font-semibold">Monthly summary</p>
        <p className="flex gap-4 text-xs text-haze">
          <span><i className="mr-1.5 inline-block size-2.5 rounded-sm bg-sky" />Income</span>
          <span><i className="mr-1.5 inline-block size-2.5 rounded-sm bg-mint" />Expenses</span>
        </p>
      </div>
      <div className="mt-5 flex flex-1 items-end justify-between gap-3 border-b border-line">
        {[[78, 52], [78, 64], [84, 47], [84, 70], [90, 58], [90, 44]].map(([income, spent], i) => (
          <div key={i} className="flex h-full flex-1 items-end justify-center gap-1">
            <span className="w-3 rounded-t bg-sky sm:w-4" style={{ height: `${income}%` }} />
            <span className="w-3 rounded-t bg-mint sm:w-4" style={{ height: `${spent}%` }} />
          </div>
        ))}
      </div>
      <div className="mt-4 flex gap-2 text-xs text-haze">
        {["Groceries", "Bills", "Transport"].map((c) => (
          <span key={c} className="rounded-md border border-line px-2.5 py-1">{c}</span>
        ))}
      </div>
    </div>
  );
}

export default function ProjectPreview({ project }: { project: Project }) {
  if (project.image) {
    return (
      <div className="relative aspect-video overflow-hidden rounded-t-2xl border-b border-line">
        <Image
          src={project.image}
          alt={`${project.title} screenshot`}
          fill
          sizes="(min-width: 1024px) 560px, 100vw"
          className="object-cover object-top"
        />
      </div>
    );
  }
  return (
    <div
      role="img"
      aria-label={`Illustration of the ${project.title}`}
      className="h-72 overflow-hidden rounded-t-2xl border-b border-line bg-linear-to-br from-mint/15 via-panel to-sky/20 px-6 pt-8 sm:px-10"
    >
      <div aria-hidden className="h-full rounded-t-xl border border-b-0 border-line bg-night">
        {project.preview === "school" ? <School /> : <Expenses />}
      </div>
    </div>
  );
}
