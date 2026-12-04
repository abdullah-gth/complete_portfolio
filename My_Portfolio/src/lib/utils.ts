import type React from "react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * Returns responsive width classes for cards inside a centered flex-wrap container
 * so remaining cards automatically expand and center without leaving empty grid slots.
 */
export function getAdaptiveCardWidth(
  count: number,
  options: { maxCols?: 3 | 4; gap?: "6" | "7"; twoColBreakpoint?: "sm" | "md" } = {}
): string {
  const { maxCols = 4, gap = "6", twoColBreakpoint = "md" } = options;

  if (count <= 1) return "w-full max-w-md";

  if (gap === "7") {
    if (count === 2) return "w-full md:w-[calc((100%-1.75rem)/2)] lg:max-w-lg";
    return "w-full md:w-[calc((100%-1.75rem)/2)] lg:w-[calc((100%-3.5rem)/3)]";
  }

  const twoCol =
    twoColBreakpoint === "sm"
      ? "sm:w-[calc((100%-1.5rem)/2)]"
      : "md:w-[calc((100%-1.5rem)/2)]";

  if (count === 2) return `w-full ${twoCol} lg:max-w-md`;
  if (count === 3 || maxCols === 3) {
    return `w-full ${twoCol} lg:w-[calc((100%-3rem)/3)]`;
  }
  return `w-full ${twoCol} lg:w-[calc((100%-4.5rem)/4)]`;
}

/**
 * Updates --mouse-x / --mouse-y CSS variables on a card for cursor-following spotlight effects.
 */
export function handleCardSpotlight(e: React.MouseEvent<HTMLElement>) {
  const el = e.currentTarget;
  const rect = el.getBoundingClientRect();
  el.style.setProperty("--mouse-x", `${e.clientX - rect.left}px`);
  el.style.setProperty("--mouse-y", `${e.clientY - rect.top}px`);
}
