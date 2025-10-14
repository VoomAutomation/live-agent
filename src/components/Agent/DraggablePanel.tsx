import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { Card } from "@/components/ui/card";

function useDraggablePanel(isActive: boolean) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);

  const posRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const dragCtxRef = useRef<{
    offsetX: number;
    offsetY: number;
    maxX: number;
    maxY: number;
  } | null>(null);

  const nextPosRef = useRef<{ x: number; y: number } | null>(null);
  const rafIdRef = useRef<number | null>(null);
  const rafPendingRef = useRef(false);

  const applyInitialStyle = useCallback(() => {
    const el = containerRef.current;
    if (!el) return;
    el.style.position = "fixed";
    el.style.left = "0px";
    el.style.top = "0px";
    el.style.transform = `translate3d(${posRef.current.x}px, ${posRef.current.y}px, 0)`;
    el.style.zIndex = "50";
  }, []);

  useLayoutEffect(() => {
    if (!isActive) return;
    const el = containerRef.current;
    if (!el) return;

    if (posRef.current.x === 0 && posRef.current.y === 0) {
      const rect = el.getBoundingClientRect();
      posRef.current = { x: rect.left, y: rect.top };
    }
    applyInitialStyle();
  }, [isActive, applyInitialStyle]);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    el.style.willChange = isDragging ? "transform" : "";
    return () => {
      el.style.willChange = "";
    };
  }, [isDragging]);

  const scheduleApply = useCallback(() => {
    if (rafPendingRef.current) return;
    rafPendingRef.current = true;

    rafIdRef.current = requestAnimationFrame(() => {
      rafPendingRef.current = false;
      const el = containerRef.current;
      const np = nextPosRef.current;
      if (!el || !np) return;

      const ctx = dragCtxRef.current;
      const x = Math.max(0, Math.min(np.x, ctx ? ctx.maxX : np.x));
      const y = Math.max(0, Math.min(np.y, ctx ? ctx.maxY : np.y));

      posRef.current = { x, y };
      el.style.transform = `translate3d(${x}px, ${y}px, 0)`;
    });
  }, []);

  const onPointerDown = useCallback((e: React.PointerEvent) => {
    const el = containerRef.current;
    if (!el || e.button !== 0) return;

    const target = e.target as HTMLElement;
    if (target.closest("button, input, [data-no-drag]")) return;

    const rect = el.getBoundingClientRect();
    dragCtxRef.current = {
      offsetX: e.clientX - rect.left,
      offsetY: e.clientY - rect.top,
      maxX: window.innerWidth - rect.width,
      maxY: window.innerHeight - rect.height,
    };

    setIsDragging(true);
    el.setPointerCapture?.(e.pointerId);
    e.preventDefault();
  }, []);

  useEffect(() => {
    if (!isActive || !isDragging) return;

    const onMove = (e: PointerEvent) => {
      const ctx = dragCtxRef.current;
      if (!ctx) return;
      nextPosRef.current = {
        x: e.clientX - ctx.offsetX,
        y: e.clientY - ctx.offsetY,
      };
      scheduleApply();
    };

    const onUp = () => {
      setIsDragging(false);
      dragCtxRef.current = null;
      nextPosRef.current = null;
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerup", onUp, { passive: true });

    document.body.style.userSelect = "none";
    document.body.style.cursor = "grabbing";

    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      document.body.style.userSelect = "";
      document.body.style.cursor = "";
      if (rafIdRef.current) cancelAnimationFrame(rafIdRef.current);
      rafPendingRef.current = false;
    };
  }, [isActive, isDragging, scheduleApply]);

  useEffect(() => {
    if (!isActive) return;

    const onResize = () => {
      const el = containerRef.current;
      if (!el) return;

      const rect = el.getBoundingClientRect();
      const maxX = window.innerWidth - rect.width;
      const maxY = window.innerHeight - rect.height;

      const x = Math.max(0, Math.min(posRef.current.x, maxX));
      const y = Math.max(0, Math.min(posRef.current.y, maxY));
      posRef.current = { x, y };
      el.style.transform = `translate3d(${x}px, ${y}px, 0)`;

      if (dragCtxRef.current) {
        dragCtxRef.current.maxX = maxX;
        dragCtxRef.current.maxY = maxY;
      }
    };

    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [isActive]);

  return { containerRef, onPointerDown, isDragging };
}

export type DraggablePanelProps = {
  children: (props: React.PropsWithChildren<{
    onPointerDown: React.PointerEventHandler;
  }>) => React.ReactNode
}

export function DraggablePanel({ children }: DraggablePanelProps) {

  const { containerRef, onPointerDown, isDragging } =
    useDraggablePanel(true); // always active

  return <Card
    ref={containerRef}
    className={`agent-expanded flex h-[600px] lg:h-[750px] w-80 lg:w-96 !py-0 flex-col shadow-xl ${isDragging ? "transition-none" : "transition-shadow"
      }`}
  >
    {children({ onPointerDown })}
  </Card>

}

