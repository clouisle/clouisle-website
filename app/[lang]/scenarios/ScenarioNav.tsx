"use client";

import { useEffect, useRef, useState } from "react";

type ScenarioLink = { id: string; title: string };

export default function ScenarioNav({ label, scenarios }: { label: string; scenarios: ScenarioLink[] }) {
  const [activeId, setActiveId] = useState(scenarios[0]?.id);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const list = navRef.current?.querySelector("ol");
    const active = list?.querySelector<HTMLElement>('[aria-current="location"]');
    if (!list || !active || list.scrollWidth <= list.clientWidth) return;
    const offset = active.getBoundingClientRect().left - list.getBoundingClientRect().left;
    list.scrollTo({ left: list.scrollLeft + offset - (list.clientWidth - active.offsetWidth) / 2, behavior: "instant" });
  }, [activeId]);

  useEffect(() => {
    const sections = scenarios.map(({ id }) => document.getElementById(id)).filter((section): section is HTMLElement => section !== null);
    let frame = 0;

    function updateActive() {
      frame = 0;
      const readingLine = window.innerHeight * 0.35;
      let active = sections[0];
      for (const section of sections) {
        if (section.getBoundingClientRect().top <= readingLine) active = section;
        else break;
      }
      if (active) setActiveId(active.id);
    }

    function onScroll() {
      if (!frame) frame = window.requestAnimationFrame(updateActive);
    }

    updateActive();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [scenarios]);

  return (
    <nav ref={navRef} className="scenario-nav" aria-label={label}>
      <p className="scenario-nav-label">{label}</p>
      <ol>
        {scenarios.map((scenario, index) => (
          <li key={scenario.id}>
            <a href={`#${scenario.id}`} aria-current={activeId === scenario.id ? "location" : undefined}>
              <span>{String(index + 1).padStart(2, "0")}</span>{scenario.title}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
