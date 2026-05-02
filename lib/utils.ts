import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatPrice(value: number) {
  if (value >= 1000) {
    return `$${(value / 1000).toLocaleString("en-US", {
      maximumFractionDigits: 1,
    })}K`;
  }
  return `$${value.toLocaleString("en-US")}`;
}
