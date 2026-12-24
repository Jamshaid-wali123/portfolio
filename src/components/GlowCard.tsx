"use client";

export default function GlowCard({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      onPointerMove={(e) => {
        const box = e.currentTarget.getBoundingClientRect();
        e.currentTarget.style.setProperty("--x", `${e.clientX - box.left}px`);
        e.currentTarget.style.setProperty("--y", `${e.clientY - box.top}px`);
      }}
      className={`glow relative h-full rounded-2xl border border-line bg-panel transition-colors duration-300 hover:border-mint/40 ${className}`}
    >
      {children}
    </div>
  );
}
