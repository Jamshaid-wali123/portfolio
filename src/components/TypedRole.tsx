"use client";

import { useEffect, useState } from "react";

export default function TypedRole({ roles }: { roles: string[] }) {
  const [text, setText] = useState(roles[0]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let role = 0;
    let length = roles[0].length;
    let deleting = true;
    let timer: ReturnType<typeof setTimeout>;

    function tick() {
      length += deleting ? -1 : 1;
      setText(roles[role].slice(0, length));
      let wait = deleting ? 35 : 75;
      if (deleting && length === 0) {
        deleting = false;
        role = (role + 1) % roles.length;
        wait = 300;
      } else if (!deleting && length === roles[role].length) {
        deleting = true;
        wait = 2200;
      }
      timer = setTimeout(tick, wait);
    }

    timer = setTimeout(tick, 2200);
    return () => clearTimeout(timer);
  }, [roles]);

  return (
    <p className="h-8 font-mono text-lg text-frost sm:text-xl">
      <span className="sr-only">{roles.join(", ")}</span>
      <span aria-hidden>
        {text}
        <span className="caret ml-1 inline-block h-5 w-0.5 translate-y-0.5 bg-mint" />
      </span>
    </p>
  );
}
