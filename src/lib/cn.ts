import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * Joins conditional class names and resolves Tailwind conflicts.
 * @example cn("px-2", isActive && "text-ansi-green")
 */
export const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));
