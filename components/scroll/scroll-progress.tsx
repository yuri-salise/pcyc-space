'use client';

import { useEffect, useRef } from 'react';

interface Track {
  el: HTMLElement;
  from: number;
  to: number;
  pinned: boolean;
  once: boolean;
  value: number;
  target: number;
  started: boolean;
}

const tracks = new Set<Track>();
let frame = 0;
let lastTime = 0;
let lastY = 0;
let observer: ResizeObserver | null = null;

/** Layout position, ignoring transforms, so an element's own movement cannot feed back into its progress. */
function pageTop(el: HTMLElement): number {
  let top = 0;
  for (let node: HTMLElement | null = el; node; node = node.offsetParent as HTMLElement | null) top += node.offsetTop;
  return top;
}

function tick(time: number) {
  frame = 0;
  const y = window.scrollY;
  const vh = window.innerHeight;
  const atEnd = document.documentElement.scrollHeight - vh - y < 4;
  // After a long jump, show the right frame at once instead of replaying the way there.
  const jumped = Math.abs(y - lastY) > vh;
  const blend = 1 - Math.exp(-Math.min(64, time - lastTime || 16) / 80);
  lastTime = time;
  lastY = y;

  // Positions are read again on every frame: images, fonts and late content move them.
  for (const t of tracks) {
    const top = pageTop(t.el);
    const start = top - t.from * vh;
    const end = t.pinned ? top + t.el.offsetHeight - vh : top - t.to * vh;
    const raw = atEnd && t.once ? 1 : Math.min(1, Math.max(0, (y - start) / Math.max(1, end - start)));
    t.target = t.once ? Math.max(t.target, raw) : raw;
  }
  let moving = false;
  for (const t of tracks) {
    const gap = t.target - t.value;
    const next = !t.started || jumped || Math.abs(gap) < 0.0008 ? t.target : t.value + gap * blend;
    if (next !== t.value || !t.started) t.el.style.setProperty('--p', next.toFixed(4));
    t.value = next;
    t.started = true;
    if (next !== t.target) moving = true;
  }
  if (moving) request();
}

function request() {
  if (!frame) frame = requestAnimationFrame(tick);
}

function add(track: Track) {
  if (tracks.size === 0) {
    window.addEventListener('scroll', request, { passive: true });
    window.addEventListener('resize', request);
    observer = new ResizeObserver(request);
    observer.observe(document.body);
  }
  tracks.add(track);
  request();
  return () => {
    tracks.delete(track);
    if (tracks.size > 0) return;
    window.removeEventListener('scroll', request);
    window.removeEventListener('resize', request);
    observer?.disconnect();
    cancelAnimationFrame(frame);
    frame = 0;
  };
}

interface ScrollProgressProps {
  children: React.ReactNode;
  className?: string;
  /** Where this element's top sits, as a share of the screen height, when progress is 0 and 1. */
  from?: number;
  to?: number;
  /** Progress runs while a sticky child is held on screen. */
  pinned?: boolean;
  /** Never runs backwards, so content that has arrived does not fade out again on the way up. */
  once?: boolean;
}

/**
 * Publishes scroll progress as the CSS variable --p (0 to 1). All movement lives in CSS,
 * so without JavaScript or with reduced motion the page shows its settled layout.
 */
export function ScrollProgress({ children, className, from = 1, to = 0, pinned = false, once = false }: ScrollProgressProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ref.current) return;
    return add({ el: ref.current, from, to, pinned, once, value: 0, target: 0, started: false });
  }, [from, to, pinned, once]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
