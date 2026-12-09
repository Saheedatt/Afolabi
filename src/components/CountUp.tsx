import { useEffect, useState } from "react";

/**
 * Counts the number inside a value like "13,000+ players" or "CA$2,513 raised" up from 0.
 * The page is rendered with the final value, so it reads correctly without JavaScript and to screen
 * readers; the count only plays for people who haven't asked for reduced motion, and waits for `run`.
 */
export function CountUp({ value, run = true, ms = 1100, delay = 0 }: { value: string; run?: boolean; ms?: number; delay?: number }) {
  const m = value.match(/^(\D*)([\d,]+)(.*)$/);
  const target = m ? Number(m[2].replace(/,/g, "")) : 0;
  // starts at 0 in the browser (the client renders fresh, it doesn't hydrate); null shows the final value
  const [n, setN] = useState<number | null>(() =>
    typeof window !== "undefined" && m && !matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : null,
  );

  useEffect(() => {
    if (!run || !m || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    let start = 0;
    const step = (t: number) => {
      if (!start) start = t;
      const p = Math.min(1, (t - start) / ms);
      setN(Math.round(target * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(step);
    };
    const id = window.setTimeout(() => (raf = requestAnimationFrame(step)), delay);
    return () => {
      clearTimeout(id);
      cancelAnimationFrame(raf);
    };
    // the value never changes while mounted; the count starts once `run` turns true
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [run]);

  if (!m) return <>{value}</>;
  const shown = n === null ? value : `${m[1]}${n.toLocaleString("en-US")}${m[3]}`;
  return (
    <span className="count-up">
      <span className="visually-hidden">{value}</span>
      {/* the final value keeps its width while the number runs */}
      <span className="count-up-ghost" aria-hidden="true">
        {value}
      </span>
      <span className="count-up-live" aria-hidden="true">
        {shown}
      </span>
    </span>
  );
}
