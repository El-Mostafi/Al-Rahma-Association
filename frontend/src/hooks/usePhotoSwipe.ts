import { useRef, type PointerEvent } from "react";

// Rightward gestures advance through photographs in the Arabic reading order.
export default function usePhotoSwipe(step: (direction: number) => void) {
  const start = useRef<{ x: number; y: number } | null>(null);
  return {
    onPointerDown(event: PointerEvent<HTMLElement>) {
      if (!event.isPrimary || event.button !== 0) return;
      start.current = { x: event.clientX, y: event.clientY };
      event.currentTarget.setPointerCapture(event.pointerId);
    },
    onPointerUp(event: PointerEvent<HTMLElement>) {
      if (!start.current || !event.isPrimary) return;
      const dx = event.clientX - start.current.x;
      const dy = event.clientY - start.current.y;
      if (Math.abs(dx) > Math.max(42, Math.abs(dy) * 1.3)) step(Math.sign(dx));
      start.current = null;
    },
    onPointerCancel() {
      start.current = null;
    },
  };
}
