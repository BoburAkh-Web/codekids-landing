import { cn } from "cn";
import type { ComponentProps } from "react";

export const fieldClass =
  "w-full min-w-0 rounded-chip border-2 border-navy/45 bg-cream px-4 text-base text-navy transition-colors duration-150 outline-none placeholder:text-navy/65 hover:border-navy/70 focus-visible:border-navy focus-visible:shadow-none focus-visible:outline-3 focus-visible:outline-offset-1 focus-visible:outline-yellow aria-invalid:border-navy aria-invalid:bg-yellow-soft";

export function Input({ className, ...props }: ComponentProps<"input">) {
  return <input data-slot="input" className={cn("h-13", fieldClass, className)} {...props} />;
}
