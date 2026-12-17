/*
    Credit: Magic UI - https://magicui.design/
    Source: https://magicui.design/docs/components/animated-gradient-text
*/

import { cn } from "@/lib/utils";
import { ComponentPropsWithoutRef } from "react";

export interface AnimatedGradientTextProps
  extends ComponentPropsWithoutRef<"div"> {
  speed?: number;
  colorFrom?: string;
  colorTo?: string;
}

export function AnimatedGradientText({
  children,
  className,
  speed = 1,
  colorFrom = "#ffaa40",
  colorTo = "#9c40ff",
  ...props
}: AnimatedGradientTextProps) {
  return (
    <span className="relative inline-block">
      {/* Shadow element */}
      <span
        className={cn(
          "absolute blur-[2px] opacity-60 text-black translate-x-[2px] translate-y-[2px]",
          className
        )}
        {...props}
      >
        {children}
      </span>

      {/* Main gradient text */}
      <span
        style={
          {
            "--bg-size": `${speed * 300}%`,
            "--color-from": colorFrom,
            "--color-to": colorTo,
          } as React.CSSProperties
        }
        className={cn(
          `relative inline animate-gradient bg-gradient-to-r from-[var(--color-from)] via-[var(--color-to)] to-[var(--color-from)] bg-[length:var(--bg-size)_100%] bg-clip-text text-transparent`,
          className
        )}
        {...props}
      >
        {children}
      </span>
    </span>
  );
}
