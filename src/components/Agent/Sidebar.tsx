import { cn } from "@/lib/utils";
import { useEffect, useMemo, useRef } from "react";

type Side = "right" | "left" | "top" | "bottom";

type SidebarProps = {
  isOpen: boolean;
  onClose: () => void;
  side?: Side;
  width?: number; // used for left/right (px)
  height?: number; // used for top/bottom (px)
  children: React.ReactNode;
  className?: string;
};

export function Sidebar({
  isOpen,
  onClose,
  side = "right",
  width = 380,
  height = 360,
  children,
  className = "",
}: SidebarProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  // Compute positioning and slide direction
  const { baseStyle, translateClosed } = useMemo(() => {
    switch (side) {
      case "left":
        return {
          baseStyle: {
            top: 0,
            left: 0,
            height: "100vh",
            width,
            maxWidth: "90vw",
          } as React.CSSProperties,
          translateClosed: "translate-x-[-100%]",
        };
      case "right":
        return {
          baseStyle: {
            top: 0,
            right: 0,
            height: "100vh",
            width,
            maxWidth: "90vw",
          } as React.CSSProperties,
          translateClosed: "translate-x-full",
        };
      case "top":
        return {
          baseStyle: {
            top: 0,
            left: 0,
            right: 0,
            width: "100vw",
            height,
            maxHeight: "90vh",
          } as React.CSSProperties,
          translateClosed: "translate-y-[-100%]",
        };
      case "bottom":
        return {
          baseStyle: {
            bottom: 0,
            left: 0,
            right: 0,
            width: "100vw",
            height,
            maxHeight: "90vh",
          } as React.CSSProperties,
          translateClosed: "translate-y-full",
        };
      default:
        return {
          baseStyle: {},
          translateClosed: "",
        };
    }
  }, [side, width, height]);

  return (
    <aside
      ref={ref}
      aria-label="Agent sidebar"
      style={baseStyle}
      className={cn(
        "fixed z-50 border-base-200 bg-base-100 shadow-xl",
        "transition-transform duration-300 ease-in-out will-change-transform",
        isOpen ? "translate-x-0 translate-y-0" : translateClosed,
        // Borders for visual separation
        side === "right" ? "border-l" : "",
        side === "left" ? "border-r" : "",
        side === "top" ? "border-b" : "",
        side === "bottom" ? "border-t" : "",
        className,
      )}
    >
      {children}
    </aside>
  );
}
