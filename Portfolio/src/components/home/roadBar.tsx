import { useEffect, useRef, useState } from "react";
import { roadPosition } from "../../lib/roadPosition";
import { Jeepney } from "../jeepney/jeepney";

const STOPS = [
  { id: "experience", label: "Jobs" },
  { id: "projects", label: "Projects" },
  { id: "more", label: "More work" },
  { id: "contact", label: "Contact" },
];

/** True while someone is filling in a form that's on screen. */
function isTyping() {
  const form = document.activeElement?.closest("form");
  if (!form) return false;
  const { top, bottom } = form.getBoundingClientRect();
  return bottom > 0 && top < window.innerHeight;
}

export default function RoadBar() {
  const barRef = useRef<HTMLElement>(null);
  const jeepneyRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const bar = barRef.current;
    const jeepney = jeepneyRef.current;
    if (!bar || !jeepney) return;

    const calm = window.matchMedia("(prefers-reduced-motion: reduce)");
    let sectionTops: number[] = [];
    let stops: number[] = [];
    let frame = 0;

    const update = () => {
      frame = 0;
      const road = roadPosition({
        scrollY: window.scrollY,
        viewport: window.innerHeight,
        pageHeight: document.documentElement.scrollHeight,
        sectionTops,
        stops,
      });
      // With reduced motion it jumps between stops instead of driving.
      const x = calm.matches ? stops[road.active] : road.x;
      jeepney.style.transform = `translateX(${x}px)`;
      setActive(road.active);
      setVisible(road.visible && !isTyping());
    };
    const updateSoon = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    const measure = () => {
      sectionTops = STOPS.map(({ id }) => {
        const section = document.getElementById(id);
        return section ? section.getBoundingClientRect().top + window.scrollY : 0;
      });
      stops = [...bar.querySelectorAll("a")].map((link) => {
        const { left, width } = link.getBoundingClientRect();
        return left + width / 2;
      });
      updateSoon();
    };

    // Also runs once at the start.
    const sizes = new ResizeObserver(measure);
    sizes.observe(document.body);
    window.addEventListener("resize", measure);
    window.addEventListener("scroll", updateSoon, { passive: true });
    document.addEventListener("focusin", updateSoon);
    document.addEventListener("focusout", updateSoon);

    return () => {
      cancelAnimationFrame(frame);
      sizes.disconnect();
      window.removeEventListener("resize", measure);
      window.removeEventListener("scroll", updateSoon);
      document.removeEventListener("focusin", updateSoon);
      document.removeEventListener("focusout", updateSoon);
    };
  }, []);

  return (
    <nav
      ref={barRef}
      className="road"
      aria-label="Sections"
      aria-hidden={!visible}
      inert={!visible}
    >
      <ul>
        {STOPS.map(({ id, label }, index) => (
          <li key={id}>
            <a href={`#${id}`} aria-current={index === active ? "true" : undefined}>
              {label}
            </a>
          </li>
        ))}
      </ul>
      <div className="road-strip" aria-hidden="true">
        <div ref={jeepneyRef} className="road-jeepney" data-mini>
          <Jeepney />
        </div>
      </div>
    </nav>
  );
}
