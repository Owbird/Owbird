"use client";

import { useEffect, useState } from "react";

import styles from "@/app/universe.module.css";

import { IdentityLogo } from "./identity-logo";

export type Destination = "observatory" | "workshop" | "archive" | "identity";

type ChapterLocation = { id: string; destination: Destination };

export function ChapterVisual({ destination, active }: { destination: Destination; active?: boolean }) {
  return (
    <div className={styles.chapterVisual} data-destination={destination} data-active={active} aria-hidden="true">
      <div className={styles.chapterStars} />
      <div className={styles.chapterObject}>
        {destination === "identity" ? (
          <IdentityLogo />
        ) : (
          <div className={styles.structure}><span /><span /><span /></div>
        )}
      </div>
    </div>
  );
}

export function ChapterDiagrams({ chapters }: { chapters: ChapterLocation[] }) {
  const [activeId, setActiveId] = useState<string | undefined>(chapters[0]?.id);

  useEffect(() => {
    const elements = chapters
      .map(({ id }) => document.getElementById(id))
      .filter((element) => element !== null);
    let frame: number | undefined;

    function update() {
      frame = undefined;
      const readingLine = window.innerHeight / 2;
      const current = elements.find((element) => element.getBoundingClientRect().bottom > readingLine);
      setActiveId((current ?? elements.at(-1))?.id);
    }

    function scheduleUpdate() {
      frame ??= window.requestAnimationFrame(update);
    }

    const resizeObserver = new ResizeObserver(scheduleUpdate);
    elements.forEach((element) => resizeObserver.observe(element));
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);
    scheduleUpdate();

    return () => {
      resizeObserver.disconnect();
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      if (frame !== undefined) window.cancelAnimationFrame(frame);
    };
  }, [chapters]);

  return (
    <div className={styles.diagramStage} aria-hidden="true">
      {chapters.map(({ id, destination }) => (
        <ChapterVisual key={id} destination={destination} active={id === activeId} />
      ))}
    </div>
  );
}
