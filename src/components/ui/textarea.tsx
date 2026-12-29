import { cn } from "cn";
import type { ComponentProps } from "react";
import { fieldClass } from "./input";

export function Textarea({ className, ...props }: ComponentProps<"textarea">) {
  return <textarea data-slot="textarea" className={cn("min-h-24 resize-y py-3", fieldClass, className)} {...props} />;
}
