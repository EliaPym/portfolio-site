/*
    Credit: Magic UI - https://magicui.design/
    Source: https://magicui.design/docs/components/terminal
*/

"use client";

import { cn } from "@/lib/utils";
import { motion, MotionProps } from "motion/react";
import React from "react";
import { useEffect, useRef, useState } from "react";

interface AnimatedSpanProps extends MotionProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}

export const AnimatedSpan = ({
  children,
  delay = 0,
  className,
  ...props
}: AnimatedSpanProps) => (
  <motion.div
    initial={{ opacity: 0, y: -5 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.3, delay: delay / 1000 }}
    className={cn("grid text-sm font-normal tracking-tight", className)}
    {...props}
  >
    {children}
  </motion.div>
);

interface TypingAnimationProps extends MotionProps {
  children: string;
  className?: string;
  duration?: number;
  delay?: number;
  as?: React.ElementType;
}

export const TypingAnimation = ({
  children,
  className,
  duration = 60,
  delay = 0,
  as: Component = "span",
  ...props
}: TypingAnimationProps) => {
  if (typeof children !== "string") {
    throw new Error("TypingAnimation: children must be a string. Received:");
  }

  const MotionComponent = motion.create(Component, {
    forwardMotionProps: true,
  });

  const [displayedText, setDisplayedText] = useState<string>("");
  const [started, setStarted] = useState(false);
  const elementRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const startTimeout = setTimeout(() => {
      setStarted(true);
    }, delay);
    return () => clearTimeout(startTimeout);
  }, [delay]);

  useEffect(() => {
    if (!started) return;

    let i = 0;
    const typingEffect = setInterval(() => {
      if (i < children.length) {
        setDisplayedText(children.substring(0, i + 1));
        i++;
      } else {
        clearInterval(typingEffect);
      }
    }, duration);

    return () => {
      clearInterval(typingEffect);
    };
  }, [children, duration, started]);

  return (
    <MotionComponent
      ref={elementRef}
      className={cn("text-sm font-normal tracking-tight", className)}
      {...props}
    >
      {displayedText}
    </MotionComponent>
  );
};

interface TerminalProps {
  children: React.ReactNode;
  className?: string;
}

export const Terminal = ({ children, className }: TerminalProps) => {
  const scrollContainerRef = useRef<HTMLPreElement>(null);
  const [, setChildrenArray] = useState<React.ReactNode[]>([]);

  // Detect changes to children to trigger scrolling
  useEffect(() => {
    const childArray = React.Children.toArray(children);
    setChildrenArray(childArray);

    // Scroll to bottom whenever children change
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollTop = scrollContainerRef.current.scrollHeight;
    }
  }, [children]);

  // Also scroll when typing animation adds characters
  useEffect(() => {
    const scrollToBottom = () => {
      if (scrollContainerRef.current) {
        scrollContainerRef.current.scrollTop = scrollContainerRef.current.scrollHeight;
      }
    };

    // Use MutationObserver to detect DOM changes in the terminal
    if (scrollContainerRef.current) {
      const observer = new MutationObserver(scrollToBottom);
      observer.observe(scrollContainerRef.current, {
        childList: true,
        subtree: true,
        characterData: true,
      });

      return () => observer.disconnect();
    }
  }, []);

  return (
    <div
      className={cn(
        "z-0 lg:h-[350px] lg:w-[550px] w-[80%] max-w-[550px] h-[300px] rounded-xl border border-border bg-base-100/70 backdrop-blur-sm flex flex-col font-roboto-mono text-shadow-black/40 text-shadow-sm",
        className
      )}
    >
      {/* Header */}
      <div className="flex flex-row p-4 border-b gap-y-2 border-border shrink-0">
        <div className="relative flex-1">
          <div className="flex flex-row gap-x-2">
            <div className="w-3 h-3 rounded-full shadow-inner bg-error shadow-black/30" />
            <div className="w-3 h-3 rounded-full shadow-inner bg-warning shadow-black/30" />
            <span className="w-3 h-3 rounded-full shadow-inner bg-success shadow-black/30" />
          </div>

          <p className="absolute inset-0 flex items-center justify-center text-sm font-roboto-mono">
            e-p@terminal:~
          </p>
        </div>
      </div>

      {/* Terminal content with scroll ref */}
      <pre
        ref={(element) => {
          // Only attach the ref for scroll behavior on screens wider than 640px (sm)
          if (typeof window !== 'undefined' && window.innerWidth >= 640) {
        scrollContainerRef.current = element;
          }
        }}
        className="flex-1 p-4 overflow-auto terminal-scrollbar sm:scroll-smooth"
      >
        <code className="grid w-full gap-y-1 text-wrap">{children}</code>
      </pre>
    </div>
  );
};
