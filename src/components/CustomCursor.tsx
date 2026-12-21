import { useEffect, useRef } from 'react';

export function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const cursor = cursorRef.current;
    if (!cursor) return;

    const isFinePointer = window.matchMedia('(pointer: fine)').matches;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!isFinePointer || prefersReduced) return;

    let mouseX = -100;
    let mouseY = -100;
    let curX = -100;
    let curY = -100;
    let scale = 1;
    let active = false;
    let rafId = 0;

    const handleMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (!active) {
        active = true;
        curX = mouseX;
        curY = mouseY;
        cursor.style.opacity = '1';
      }
      const target = e.target as HTMLElement | null;
      const overInteractive = target?.closest('a, button, article');
      scale = overInteractive ? 1.8 : 1;
    };

    const handleLeave = () => {
      cursor.style.opacity = '0';
      active = false;
    };

    const tick = () => {
      curX += (mouseX - curX) * 0.18;
      curY += (mouseY - curY) * 0.18;
      cursor.style.transform = `translate3d(${curX - 5}px, ${curY - 5}px, 0) scale(${scale})`;
      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener('mousemove', handleMove);
    document.addEventListener('mouseleave', handleLeave);
    rafId = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
      cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div
      ref={cursorRef}
      aria-hidden="true"
      className="custom-cursor-dot fixed top-0 left-0 w-2.5 h-2.5 rounded-full bg-scrim pointer-events-none z-50 opacity-0 hidden md:block"
    />
  );
}
