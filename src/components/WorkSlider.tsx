"use client";

import Image from "next/image";
import { useEffect, useLayoutEffect, useRef, useState } from "react";

const AUTO_MS = 4000;

type Photo = { src: string; alt: string };

export function WorkSlider({ photos }: { photos: readonly Photo[] }) {
  const count = photos.length;
  const slides = [photos[count - 1], ...photos, photos[0]];
  const frameRef = useRef<HTMLDivElement>(null);
  const drag = useRef({
    active: false,
    captured: false,
    startX: 0,
    startY: 0,
    dx: 0,
    id: -1,
  });
  const [width, setWidth] = useState(0);
  const [index, setIndex] = useState(1);
  const [dragX, setDragX] = useState(0);
  const [animate, setAnimate] = useState(true);
  const [hovering, setHovering] = useState(false);
  const [dragging, setDragging] = useState(false);

  useLayoutEffect(() => {
    const el = frameRef.current;
    if (!el) return;
    const measure = () => setWidth(el.clientWidth);
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (animate) return;
    const id = requestAnimationFrame(() => setAnimate(true));
    return () => cancelAnimationFrame(id);
  }, [animate]);

  useEffect(() => {
    if (hovering || dragging || count < 2) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => {
      setAnimate(true);
      setIndex((i) => Math.min(i + 1, count + 1));
    }, AUTO_MS);
    return () => window.clearInterval(id);
  }, [hovering, dragging, count, index]);

  function go(direction: 1 | -1) {
    setAnimate(true);
    setIndex((i) =>
      direction > 0 ? Math.min(i + 1, count + 1) : Math.max(i - 1, 0),
    );
  }

  function settle(dx: number) {
    const frame = width || frameRef.current?.clientWidth || 1;
    setDragX(0);
    if (Math.abs(dx) < 8 || dx <= -frame * 0.15) {
      go(1);
      return;
    }
    if (dx >= frame * 0.15) go(-1);
  }

  function onPointerDown(event: React.PointerEvent<HTMLDivElement>) {
    if (event.button !== 0) return;
    drag.current = {
      active: true,
      captured: false,
      startX: event.clientX,
      startY: event.clientY,
      dx: 0,
      id: event.pointerId,
    };
  }

  function onPointerMove(event: React.PointerEvent<HTMLDivElement>) {
    const state = drag.current;
    if (!state.active || event.pointerId !== state.id) return;
    const dx = event.clientX - state.startX;
    const dy = event.clientY - state.startY;
    if (!state.captured) {
      if (Math.abs(dx) < 6 && Math.abs(dy) < 6) return;
      if (Math.abs(dy) > Math.abs(dx)) {
        state.active = false;
        return;
      }
      state.captured = true;
      event.currentTarget.setPointerCapture(event.pointerId);
      setDragging(true);
    }
    state.dx = dx;
    setDragX(dx);
  }

  function endDrag(event: React.PointerEvent<HTMLDivElement>) {
    const state = drag.current;
    if (!state.active || event.pointerId !== state.id) return;
    const dx = state.dx;
    const captured = state.captured;
    state.active = false;
    if (!captured) {
      go(1);
      return;
    }
    settle(dx);
    setDragging(false);
  }

  function onTransitionEnd(event: React.TransitionEvent<HTMLDivElement>) {
    if (event.propertyName !== "transform" || event.target !== event.currentTarget) {
      return;
    }
    if (index === 0 || index === count + 1) {
      setAnimate(false);
      setIndex(index === 0 ? count : 1);
    }
  }

  const real = index === 0 ? count - 1 : index === count + 1 ? 0 : index - 1;
  const offset = (width ? -index * width : 0) + dragX;

  return (
    <div
      className="mt-10"
      onMouseEnter={() => setHovering(true)}
      onMouseLeave={() => setHovering(false)}
    >
      <div
        ref={frameRef}
        className={`relative aspect-[4/5] w-full max-w-xl touch-pan-y overflow-hidden select-none sm:aspect-[5/4] ${
          dragging ? "cursor-grabbing" : "cursor-grab"
        }`}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onDragStart={(event) => event.preventDefault()}
        role="region"
        aria-roledescription="Karussell"
        aria-label="Arbeiten aus dem Studio"
      >
        <div
          className="flex h-full"
          style={{
            transform: width ? `translate3d(${offset}px, 0, 0)` : undefined,
            transition: animate && dragX === 0 ? "transform 550ms ease" : "none",
          }}
          onTransitionEnd={onTransitionEnd}
        >
          {slides.map((photo, i) => (
            <div
              key={`${photo.src}-${i}`}
              className="relative h-full shrink-0"
              style={{ width: width || "100%" }}
            >
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                draggable={false}
                className="pointer-events-none object-cover"
                sizes="(max-width: 1024px) 100vw, 36rem"
              />
            </div>
          ))}
        </div>
      </div>
      <div className="mt-5 flex max-w-xl gap-2">
        {photos.map((photo, i) => (
          <button
            key={photo.src}
            type="button"
            aria-label={photo.alt}
            aria-current={i === real}
            className={`h-1.5 rounded-full transition-all ${
              i === real ? "w-6 bg-amber" : "w-1.5 bg-ink/25"
            }`}
            onClick={() => {
              setAnimate(true);
              setIndex(i + 1);
            }}
          />
        ))}
      </div>
    </div>
  );
}
