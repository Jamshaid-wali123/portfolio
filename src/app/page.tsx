import Image from "next/image";
import type { IconType } from "react-icons";
import { FaGithub, FaLinkedinIn, FaWhatsapp } from "react-icons/fa6";
import {
  LuArrowRight,
  LuArrowUpRight,
  LuAward,
  LuBuilding2,
  LuCheck,
  LuDatabase,
  LuLayers,
  LuMail,
  LuMapPin,
  LuMonitorSmartphone,
  LuPhone,
  LuServer,
} from "react-icons/lu";
import {
  SiCss,
  SiDotnet,
  SiExpress,
  SiGit,
  SiHtml5,
  SiJavascript,
  SiMysql,
  SiNextdotjs,
  SiNodedotjs,
  SiReact,
  SiTypescript,
} from "react-icons/si";
import { TbBrandCSharp } from "react-icons/tb";
import ContactForm from "@/components/ContactForm";
import GlowCard from "@/components/GlowCard";
import Header from "@/components/Header";
import HeroVisual from "@/components/HeroVisual";
import ProjectPreview from "@/components/ProjectPreview";
import Reveal from "@/components/Reveal";
import TypedRole from "@/components/TypedRole";
import { education, profile, projects, stats } from "@/data/portfolio";

const wrap = "mx-auto max-w-6xl px-5 sm:px-8 2xl:max-w-7xl";
const section = `${wrap} py-16 sm:py-20 lg:py-28`;
const heading = "text-3xl font-bold tracking-tight text-balance sm:text-4xl lg:text-5xl";
const lead = "mt-5 max-w-2xl text-lg leading-relaxed text-haze";

const tools: { name: string; note: string; icon: IconType; color: string }[] = [
  { name: "C#", note: "Object-oriented back ends", icon: TbBrandCSharp, color: "#c084fc" },
  { name: "ASP.NET Core", note: "MVC, Identity, EF Core", icon: SiDotnet, color: "#a88bff" },
  { name: "HTML5", note: "Semantic page structure", icon: SiHtml5, color: "#ff6a3d" },
  { name: "CSS3", note: "Responsive layouts", icon: SiCss, color: "#a78bfa" },
  { name: "JavaScript", note: "Modern ES6+", icon: SiJavascript, color: "#f7df1e" },
  { name: "TypeScript", note: "Typed JavaScript", icon: SiTypescript, color: "#4c9bea" },
  { name: "React.js", note: "Component interfaces", icon: SiReact, color: "#61dafb" },
  { name: "Next.js", note: "Full-stack React", icon: SiNextdotjs, color: "#ffffff" },
  { name: "Node.js", note: "Server-side JavaScript", icon: SiNodedotjs, color: "#7bc86c" },
  { name: "Express.js", note: "RESTful APIs", icon: SiExpress, color: "#ffffff" },
  { name: "MySQL", note: "Relational databases", icon: SiMysql, color: "#5fb0d3" },
  { name: "Git & GitHub", note: "Version control", icon: SiGit, color: "#ff6b4a" },
];

const foundations = [
  "Data structures & algorithms",
  "Object-oriented programming",
  "Programming fundamentals",
  "Requirements engineering",
];

const services: { title: string; text: string; icon: IconType; wide?: boolean }[] = [
  {
    title: "Management systems",
    text: "Records, attendance, expenses and reports in one place, like the school and household systems I've built.",
    icon: LuBuilding2,
    wide: true,
  },
  {
    title: "Full-stack web apps",
    text: "C# and ASP.NET Core MVC, with secure logins and user roles.",
    icon: LuLayers,
  },
  {
    title: "REST APIs",
    text: "Clear endpoints for your website or app to use.",
    icon: LuServer,
  },
  {
    title: "Responsive interfaces",
    text: "Screens that work as well on a phone as on a desktop.",
    icon: LuMonitorSmartphone,
  },
  {
    title: "Database design",
    text: "MySQL and Entity Framework Core, structured around the data you actually keep.",
    icon: LuDatabase,
  },
];

const whatsappHref = `https://wa.me/${profile.whatsapp}?text=${encodeURIComponent(profile.whatsappMessage)}`;

const contacts: { label: string; value: string; href?: string; icon: IconType }[] = [
  { label: "Email", value: profile.email, href: `mailto:${profile.email}`, icon: LuMail },
  { label: "Phone", value: profile.phone, href: profile.phoneHref, icon: LuPhone },
  { label: "WhatsApp", value: "Send a message", href: whatsappHref, icon: FaWhatsapp },
  { label: "Location", value: profile.location, icon: LuMapPin },
];

function Band({ text, reverse, outline }: { text: string; reverse?: boolean; outline?: boolean }) {
  return (
    <div className={`marquee flex w-max ${reverse ? "marquee-reverse" : ""}`}>
      {Array.from({ length: 8 }, (_, i) => (
        <span
          key={i}
          className={`px-6 text-5xl font-bold tracking-tight whitespace-nowrap sm:px-10 sm:text-7xl ${
            outline ? "text-outline" : "text-gradient"
          }`}
        >
          {text}
        </span>
      ))}
    </div>
  );
}

function Social({ className = "" }: { className?: string }) {
  const style =
    "grid size-12 place-items-center rounded-full border border-line bg-panel text-xl transition-colors hover:border-mint/60 hover:text-mint";
  return (
    <div className={`flex gap-3 ${className}`}>
      <a href={profile.github} aria-label="GitHub" className={style}><FaGithub /></a>
      <a href={profile.linkedin} aria-label="LinkedIn" className={style}><FaLinkedinIn /></a>
    </div>
  );
}

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <section id="top" className="hero-light overflow-hidden pt-18">
          <div
            className={`${wrap} grid items-center gap-12 py-12 sm:py-16 md:grid-cols-[1.15fr_1fr] md:gap-8 lg:min-h-[min(calc(100svh-4.5rem),46rem)] lg:grid-cols-[1.2fr_1fr] lg:gap-12 2xl:min-h-[min(calc(100svh-4.5rem),52rem)]`}
          >
            <div className="relative z-10">
              <p className="flex w-fit items-center gap-2.5 rounded-full border border-line bg-panel px-4 py-2 text-sm font-medium">
                <span aria-hidden className="size-2.5 rounded-full bg-mint" />
                Available for on-site &amp; remote jobs
              </p>
              <h1 className="mt-7 text-[clamp(2.25rem,11.5vw,2.8rem)] font-bold leading-[1.08] tracking-tight sm:text-6xl md:text-[2.75rem] lg:text-6xl 2xl:text-7xl">
                Hi, I&apos;m Muhammad <span className="text-gradient">Jamshaid Wali</span>
              </h1>
              <div className="mt-5">
                <TypedRole roles={profile.roles} />
              </div>
              <p className="mt-5 max-w-xl text-lg leading-relaxed text-haze">
                I build full-stack web applications, from responsive interfaces to the logic
                and databases behind them.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-3 sm:gap-4">
                <a
                  href="#projects"
                  className="flex items-center gap-2 rounded-full bg-gradient-accent px-7 py-3.5 font-semibold text-night transition-[filter] hover:brightness-110"
                >
                  View my work <LuArrowRight aria-hidden />
                </a>
                <a
                  href="#contact"
                  className="rounded-full border border-line bg-panel px-7 py-3.5 font-semibold transition-colors hover:border-mint/60"
                >
                  Let&apos;s talk
                </a>
                <Social />
              </div>
            </div>
            <HeroVisual />
          </div>
        </section>

        <div aria-hidden className="space-y-3 overflow-hidden border-y border-line bg-panel/50 py-10">
          <Band text={profile.shortName} outline />
          <Band text={profile.roles[0]} reverse />
        </div>

        <section id="about" className={section}>
          <Reveal className="grid items-center gap-10 md:grid-cols-[1fr_1.35fr] lg:grid-cols-[1fr_1.25fr] lg:gap-16">
            <div className="relative mx-auto aspect-square w-full max-w-md overflow-hidden rounded-[2rem] border border-line">
              <Image
                src="/about.jpg"
                alt={`${profile.name} smiling in a navy suit`}
                fill
                sizes="(min-width: 768px) 448px, 90vw"
                className="object-cover object-[42%_50%]"
              />
            </div>
            <div>
              <h2 className={heading}>Software built from the screen to the database</h2>
              <div className="mt-6 space-y-4 leading-relaxed text-haze sm:text-lg md:text-base lg:space-y-5 lg:text-lg">
                <p>
                  I&apos;m a Software Engineering graduate from NUML Islamabad. I&apos;ve built two
                  full-stack systems with C#, ASP.NET Core and MySQL: one that runs a school&apos;s
                  records and attendance, and one that keeps a household&apos;s budget.
                </p>
                <p>
                  I use Entity Framework Core for data and ASP.NET Core Identity for logins and roles.
                  I also work with React, Next.js, TypeScript, Node.js and Express.js.
                </p>
                <p>
                  I&apos;m looking for an on-site or remote software development job where I can contribute to
                  real projects and grow as a full-stack developer.
                </p>
              </div>
            </div>
          </Reveal>
          <Reveal className="mt-10 lg:mt-14">
            <dl className="grid gap-x-8 border-t border-line sm:grid-cols-3">
              {stats.map((s) => (
                <div key={s.label} className="flex items-center gap-5 border-b border-line py-5 sm:border-0 sm:py-6">
                  <dt className="order-last text-lg leading-snug">{s.label}</dt>
                  <dd className="text-gradient w-16 shrink-0 text-4xl font-bold tracking-tight sm:w-auto lg:text-5xl">{s.value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </section>

        <section id="skills" className="border-y border-line bg-panel/40">
          <div className={section}>
            <Reveal>
              <h2 className={heading}>Tools I build with</h2>
              <p className={lead}>
                A focused web toolkit, backed by solid computer science fundamentals.
              </p>
            </Reveal>
            <ul className="mt-10 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-4">
              {tools.map((t, i) => (
                <li key={t.name}>
                  <Reveal delay={(i % 4) * 60} className="h-full">
                    <GlowCard className="overflow-hidden">
                      <div
                        className="grid h-20 place-items-center sm:h-28 border-b border-line"
                        style={{
                          background: `radial-gradient(ellipse at 50% 60%, ${t.color}30, transparent 68%)`,
                        }}
                      >
                        <t.icon aria-hidden className="text-4xl sm:text-5xl" style={{ color: t.color }} />
                      </div>
                      <div className="p-4 sm:p-5">
                        <h3 className="text-lg font-semibold">{t.name}</h3>
                        <p className="mt-0.5 text-sm text-haze sm:text-base">{t.note}</p>
                      </div>
                    </GlowCard>
                  </Reveal>
                </li>
              ))}
              <li className="col-span-full">
                <Reveal className="h-full">
                  <GlowCard className="p-5">
                    <h3 className="text-lg font-semibold">Foundations</h3>
                    <ul className="mt-3 flex flex-wrap gap-x-10 gap-y-2 text-haze">
                      {foundations.map((f) => (
                        <li key={f} className="leading-snug">{f}</li>
                      ))}
                    </ul>
                  </GlowCard>
                </Reveal>
              </li>
            </ul>
          </div>
        </section>

        <section id="projects" className={section}>
          <Reveal>
            <h2 className={heading}>Projects I&apos;ve built</h2>
            <p className={lead}>Two full-stack systems built with ASP.NET Core and MySQL.</p>
          </Reveal>
          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
            {projects.map((p, i) => (
              <Reveal key={p.title} delay={i * 100} className="h-full">
                <GlowCard className="flex flex-col">
                  <ProjectPreview project={p} />
                  <div className="flex flex-1 flex-col p-5 sm:p-8">
                    <p className="font-medium text-mint">{p.kind}</p>
                    <h3 className="mt-1 text-2xl font-bold tracking-tight">{p.title}</h3>
                    <p className="mt-3 leading-relaxed text-haze">{p.summary}</p>
                    <ul className="mt-5 space-y-2.5">
                      {p.points.map((point) => (
                        <li key={point} className="flex gap-3">
                          <LuCheck aria-hidden className="mt-1 shrink-0 text-mint" />
                          {point}
                        </li>
                      ))}
                    </ul>
                    <ul className="mt-6 mb-7 flex flex-wrap gap-2 text-sm text-haze">
                      {p.stack.map((s) => (
                        <li key={s} className="rounded-lg border border-line bg-night px-3 py-1.5">{s}</li>
                      ))}
                    </ul>
                    <div className="mt-auto flex flex-wrap gap-6 border-t border-line pt-3 font-semibold">
                      <a
                        href={p.repo ?? profile.github}
                        className="flex min-h-11 items-center gap-2 transition-colors hover:text-mint"
                      >
                        <FaGithub aria-hidden /> {p.repo ? "View code" : "GitHub profile"}
                      </a>
                      {p.demo && (
                        <a href={p.demo} className="flex min-h-11 items-center gap-1.5 text-mint hover:underline">
                          Live demo <LuArrowUpRight aria-hidden />
                        </a>
                      )}
                    </div>
                  </div>
                </GlowCard>
              </Reveal>
            ))}
          </div>
        </section>

        <section id="education" className="border-y border-line bg-panel/40">
          <div className={`${section} grid gap-14 lg:grid-cols-[1fr_1.4fr]`}>
            <Reveal>
              <h2 className={heading}>Where I&apos;ve studied</h2>
              <div className="mt-9 flex items-start gap-4 rounded-2xl border border-line bg-panel p-6">
                <LuAward aria-hidden className="mt-1 shrink-0 text-3xl text-mint" />
                <div>
                  <h3 className="text-lg font-semibold">Python Essentials 1</h3>
                  <p className="text-haze">Certificate from Cisco Networking Academy</p>
                </div>
              </div>
            </Reveal>
            <ol className="relative">
              <span
                aria-hidden
                className="absolute top-3 bottom-10 left-[7px] w-0.5 bg-linear-to-b from-mint via-sky to-transparent"
              />
              {education.map((e, i) => (
                <li key={e.title} className="relative pb-11 pl-11 last:pb-0">
                  <span
                    aria-hidden
                    className="absolute top-2 left-0 size-4 rounded-full border-2 border-mint bg-night"
                  />
                  <Reveal delay={i * 80}>
                    <p className="tabular-nums text-mint">{e.years}</p>
                    <h3 className="mt-1 text-2xl font-bold tracking-tight">{e.title}</h3>
                    <p className="mt-1 text-lg">{e.place}</p>
                    {e.detail && <p className="mt-3 leading-relaxed text-haze">{e.detail}</p>}
                  </Reveal>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="services" className={section}>
          <Reveal>
            <h2 className={heading}>What I can help with</h2>
          </Reveal>
          <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {services.map((s, i) => (
              <Reveal key={s.title} delay={(i % 3) * 70} className={s.wide ? "md:col-span-2" : ""}>
                <GlowCard className="p-6 sm:p-7">
                  <s.icon aria-hidden className="text-3xl text-mint" />
                  <h3 className="mt-6 text-xl font-semibold">{s.title}</h3>
                  <p className="mt-2 max-w-md leading-relaxed text-haze">{s.text}</p>
                </GlowCard>
              </Reveal>
            ))}
          </div>
        </section>

        <section id="contact" className="hero-light border-t border-line">
          <div className={`${section} grid grid-cols-1 gap-12 lg:grid-cols-2`}>
            <Reveal>
              <h2 className={heading}>
                Let&apos;s build something <span className="text-gradient">useful together</span>
              </h2>
              <p className={lead}>
                Have a job opening or a project in mind? Send me a message.
              </p>
              <ul className="mt-9 space-y-5">
                {contacts.map((c) => (
                  <li key={c.label} className="flex min-h-12 items-center gap-3 sm:gap-4">
                    <span className="grid size-12 shrink-0 place-items-center rounded-xl border border-line bg-panel text-xl text-mint">
                      <c.icon aria-hidden />
                    </span>
                    <div className="min-w-0">
                      <p className="text-sm text-haze">{c.label}</p>
                      {c.href ? (
                        <a href={c.href} className="-mb-2 block pb-2 text-[0.8rem] font-medium min-[360px]:text-base [overflow-wrap:anywhere] hover:text-mint">
                          {c.value}
                        </a>
                      ) : (
                        <p className="font-medium">{c.value}</p>
                      )}
                    </div>
                  </li>
                ))}
              </ul>
              <Social className="mt-8" />
            </Reveal>
            <Reveal delay={100}>
              <ContactForm email={profile.email} />
            </Reveal>
          </div>
        </section>
      </main>

      <footer className="border-t border-line">
        <div className={`${wrap} flex flex-wrap justify-between gap-4 pt-8 pb-28 text-haze`}>
          <p>{profile.name}</p>
          <a href="#top" className="-my-2.5 py-2.5 hover:text-frost">Back to top</a>
        </div>
      </footer>

      <a
        href={whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp (opens in a new tab)"
        className="fixed right-4 bottom-4 z-20 grid size-14 place-items-center rounded-full bg-[#25d366] text-3xl text-white shadow-lg shadow-black/50 transition-transform hover:scale-108 motion-reduce:transition-none sm:right-7 sm:bottom-7 sm:size-15 sm:text-4xl"
      >
        <FaWhatsapp aria-hidden />
      </a>
    </>
  );
}
