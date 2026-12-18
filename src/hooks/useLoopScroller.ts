'use client';

import { KeyboardEvent, PointerEvent, useCallback, useEffect, useRef } from 'react';

/** the list is rendered this many times so it can loop endlessly in both directions */
export const LOOP_COPIES = 3;

interface Options {
  /** px per second while gliding on its own */
  speed?: number;
  /** ms of no interaction before auto-scroll resumes */
  resumeAfter?: number;
  /** externally pause the auto-scroll (e.g. while a dialog is open) */
  paused?: boolean;
  /** how far (px) one Previous / Next click moves. Defaults to ~70% of the visible width */
  getStep?: (scroller: HTMLDivElement) => number;
}

/**
 * Endless, auto-gliding, swipe/drag-able horizontal scroller with Previous / Next support.
 *
 * Usage: render your items LOOP_COPIES times inside the scroller (attach `groupRef` to the first copy),
 * spread `scrollerProps` on the scroller, and call `page(-1)` / `page(1)` from your buttons.
 */
export function useLoopScroller({ speed = 35, resumeAfter = 2500, paused = false, getStep }: Options = {}) {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const groupRef = useRef<HTMLDivElement>(null);
  const getStepRef = useRef(getStep);

  const state = useRef({
    pos: 0, // float scroll position (scrollLeft is rounded by browsers)
    lastSet: 0,
    setWidth: 0, // width of one copy of the list
    hovering: false,
    focused: false,
    dragging: false,
    visible: true,
    reduced: false,
    externalPause: false,
    pausedUntil: 0,
    dragStartX: 0,
    dragStartScroll: 0,
    dragMoved: 0,
    velocity: 0,
    lastMoveX: 0,
    lastMoveT: 0,
    inertia: 0,
    smoothUntil: 0, // button/keyboard smooth scroll in progress
  });

  useEffect(() => {
    state.current.externalPause = paused;
  }, [paused]);

  useEffect(() => {
    getStepRef.current = getStep;
  }, [getStep]);

  /* keep the position inside the middle copy so the loop never runs out */
  const normalise = useCallback((el: HTMLDivElement) => {
    const s = state.current;
    const w = s.setWidth;
    if (!w || performance.now() < s.smoothUntil) return;
    let sl = el.scrollLeft;
    if (sl < w * 0.5) sl += w;
    else if (sl > w * 1.5) sl -= w;
    else return;
    el.scrollLeft = sl;
    s.pos = sl;
    s.lastSet = el.scrollLeft;
  }, []);

  const pauseFor = useCallback(
    (ms = resumeAfter) => {
      state.current.pausedUntil = performance.now() + ms;
    },
    [resumeAfter],
  );

  /* measure one copy and centre on the middle copy */
  useEffect(() => {
    const el = scrollerRef.current;
    const group = groupRef.current;
    if (!el || !group) return;
    const s = state.current;
    s.reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const measure = () => {
      const prev = s.setWidth;
      s.setWidth = group.offsetWidth;
      if (!prev) {
        el.scrollLeft = s.setWidth;
      } else if (prev !== s.setWidth) {
        el.scrollLeft = (el.scrollLeft / prev) * s.setWidth;
      }
      s.pos = el.scrollLeft;
      s.lastSet = el.scrollLeft;
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(group);

    const io = new IntersectionObserver(([entry]) => {
      s.visible = entry.isIntersecting;
    });
    io.observe(el);

    return () => {
      ro.disconnect();
      io.disconnect();
    };
  }, []);

  /* animation loop: auto-glide + drag inertia */
  useEffect(() => {
    const el = scrollerRef.current;
    if (!el) return;
    const s = state.current;
    let frame = 0;
    let last = performance.now();

    const tick = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;

      // the user (or a smooth scroll) moved it: adopt their position
      if (Math.abs(el.scrollLeft - s.lastSet) > 1) s.pos = el.scrollLeft;

      if (!s.dragging && s.setWidth) {
        if (Math.abs(s.inertia) > 5) {
          // glide out after a mouse drag
          s.pos += s.inertia * dt;
          s.inertia *= Math.pow(0.04, dt);
          el.scrollLeft = s.pos;
          s.lastSet = el.scrollLeft;
          normalise(el);
        } else {
          s.inertia = 0;
          const isPaused = s.reduced || s.externalPause || s.hovering || s.focused || !s.visible || now < s.pausedUntil;
          if (!isPaused) {
            s.pos += speed * dt;
            el.scrollLeft = s.pos;
            s.lastSet = el.scrollLeft;
            normalise(el);
          }
        }
      }
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [normalise, speed]);

  /* Previous / Next (buttons and ← → keys): one "page" at a time */
  const page = useCallback(
    (dir: 1 | -1) => {
      const el = scrollerRef.current;
      if (!el) return;
      const s = state.current;
      s.inertia = 0;
      // land (invisibly) in the middle copy; the loop jump is held off until the smooth scroll ends
      const w = s.setWidth;
      if (w) {
        const offset = (((el.scrollLeft - w * 0.5) % w) + w) % w;
        el.scrollLeft = w * 0.5 + offset;
        s.pos = el.scrollLeft;
        s.lastSet = el.scrollLeft;
      }
      s.smoothUntil = performance.now() + 700;
      pauseFor(resumeAfter + 700);
      const step = getStepRef.current?.(el) ?? Math.max(el.clientWidth * 0.7, 220);
      el.scrollBy({ left: dir * step, behavior: s.reduced ? 'auto' : 'smooth' });
    },
    [pauseFor, resumeAfter],
  );

  /* native scrolling (touch swipe, trackpad, wheel): pause, then loop */
  const onScroll = () => {
    const el = scrollerRef.current;
    if (!el) return;
    if (Math.abs(el.scrollLeft - state.current.lastSet) > 1) pauseFor();
    normalise(el);
  };

  /* mouse drag (touch uses native swipe) */
  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse' || e.button !== 0) return;
    // let buttons / links inside the items work normally (pointer capture would swallow their click)
    if ((e.target as HTMLElement).closest('button, a')) return;
    const el = scrollerRef.current;
    if (!el) return;
    const s = state.current;
    s.dragging = true;
    s.inertia = 0;
    s.dragStartX = e.clientX;
    s.dragStartScroll = el.scrollLeft;
    s.dragMoved = 0;
    s.velocity = 0;
    s.lastMoveX = e.clientX;
    s.lastMoveT = performance.now();
    el.setPointerCapture(e.pointerId);
  };

  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    const s = state.current;
    const el = scrollerRef.current;
    if (!s.dragging || !el) return;
    const dx = e.clientX - s.dragStartX;
    s.dragMoved = Math.max(s.dragMoved, Math.abs(dx));
    el.scrollLeft = s.dragStartScroll - dx;
    s.pos = el.scrollLeft;
    s.lastSet = el.scrollLeft;

    const now = performance.now();
    const dtm = now - s.lastMoveT;
    if (dtm > 0) s.velocity = (-(e.clientX - s.lastMoveX) / dtm) * 1000;
    s.lastMoveX = e.clientX;
    s.lastMoveT = now;

    // re-anchor the drag if the loop jumped
    const before = el.scrollLeft;
    normalise(el);
    if (el.scrollLeft !== before) s.dragStartScroll += el.scrollLeft - before;
  };

  const endDrag = (e: PointerEvent<HTMLDivElement>) => {
    const s = state.current;
    if (!s.dragging) return;
    s.dragging = false;
    scrollerRef.current?.releasePointerCapture(e.pointerId);
    const recent = performance.now() - s.lastMoveT < 80;
    s.inertia = recent ? Math.max(-3000, Math.min(3000, s.velocity)) : 0;
    pauseFor();
  };

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      page(1);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      page(-1);
    }
  };

  /** props to spread on the scroller element (together with `ref={scrollerRef}`) */
  const scrollerProps = {
    onScroll,
    onPointerDown,
    onPointerMove,
    onPointerUp: endDrag,
    onPointerCancel: endDrag,
    onPointerEnter: (e: PointerEvent<HTMLElement>) => {
      if (e.pointerType === 'mouse') state.current.hovering = true;
    },
    onPointerLeave: (e: PointerEvent<HTMLElement>) => {
      if (e.pointerType === 'mouse') {
        state.current.hovering = false;
        pauseFor(600);
      }
    },
    onTouchStart: () => pauseFor(60_000),
    onTouchEnd: () => pauseFor(),
    onFocus: () => {
      state.current.focused = true;
    },
    onBlur: () => {
      state.current.focused = false;
    },
    onKeyDown,
    onDragStart: (e: { preventDefault: () => void }) => e.preventDefault(),
  };

  /** spread on the Previous / Next buttons so the carousel holds still while the mouse is over them */
  const controlProps = {
    onPointerEnter: (e: PointerEvent<HTMLElement>) => {
      if (e.pointerType === 'mouse') state.current.hovering = true;
    },
    onPointerLeave: (e: PointerEvent<HTMLElement>) => {
      if (e.pointerType === 'mouse') {
        state.current.hovering = false;
        pauseFor(600);
      }
    },
  };

  return { scrollerRef, groupRef, scrollerProps, controlProps, page };
}
