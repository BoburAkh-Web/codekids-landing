import { cn } from "cn";
import type { ComponentProps } from "react";

export function Label({ className, ...props }: ComponentProps<"label">) {
  return <label data-slot="label" className={cn("mb-1.5 block font-extrabold", className)} {...props} />;
}
