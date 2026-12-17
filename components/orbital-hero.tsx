"use client";

import dynamic from "next/dynamic";
import { Component, useEffect, useRef, useState, type PointerEvent, type ReactNode } from "react";

const OrbitalScene = dynamic(() => import("./orbital-scene"), { ssr: false });

class SceneBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    return this.state.failed ? null : this.props.children;
  }
}

export function OrbitalHero() {
  const visual = useRef<HTMLDivElement>(null);
  const input = useRef({ x: 0, y: 0 });
  const renderFrame = useRef(() => {});
  const dragStart = useRef<{ clientX: number; x: number } | null>(null);
  const offset = useRef(0);
  const [enabled, setEnabled] = useState(false);
  const [ready, setReady] = useState(false);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const element = visual.current;
    if (!element) return;
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting));
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setEnabled(!preference.matches);
    update();
    preference.addEventListener("change", update);
    return () => preference.removeEventListener("change", update);
  }, []);

  function onPointerMove(event: PointerEvent<HTMLDivElement>) {
    if (!enabled || !ready) return;
    if (dragStart.current) {
      offset.current = dragStart.current.x + (event.clientX - dragStart.current.clientX) * 0.009;
    }
    if (event.pointerType === "mouse" || dragStart.current) {
      const bounds = event.currentTarget.getBoundingClientRect();
      input.current.x = offset.current + ((event.clientX - bounds.left) / bounds.width - 0.5) * 0.4;
      input.current.y = ((event.clientY - bounds.top) / bounds.height - 0.5) * 0.36;
      renderFrame.current();
    }
  }

  function resetParallax() {
    input.current = { x: offset.current, y: 0 };
    renderFrame.current();
  }

  return (
    <div
      ref={visual}
      className="orbital-visual"
      aria-hidden="true"
      data-live={enabled && ready}
      onPointerDown={(event) => {
        if (!enabled || !ready || !event.isPrimary || event.button !== 0) return;
        dragStart.current = { clientX: event.clientX, x: offset.current };
        event.currentTarget.setPointerCapture(event.pointerId);
      }}
      onPointerMove={onPointerMove}
      onLostPointerCapture={() => {
        dragStart.current = null;
        resetParallax();
      }}
      onPointerLeave={() => {
        if (!dragStart.current) resetParallax();
      }}
    >
      <div className="orbital-fallback"><i /><i /><i /></div>
      {enabled && (
        <SceneBoundary>
          <OrbitalScene
            input={input}
            animate={inView && ready}
            renderFrame={renderFrame}
            onReady={() => setReady(true)}
            onFailure={() => setReady(false)}
          />
        </SceneBoundary>
      )}
    </div>
  );
}
