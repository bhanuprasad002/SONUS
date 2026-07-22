import type { ReactNode, HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

export function GlassCard({ className, children, ...props }: HTMLAttributes<HTMLDivElement> & { children?: ReactNode }) {
  return (
    <div
      className={cn(
        "glass rounded-3xl p-5 shadow-[0_20px_60px_-30px_rgba(0,0,0,0.9)]",
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}
