"use client";

import { cn } from "cn";
import { Dialog as Primitive } from "radix-ui";
import type { ComponentProps } from "react";

export const Dialog = Primitive.Root;
export const DialogTrigger = Primitive.Trigger;
export const DialogClose = Primitive.Close;
export const DialogTitle = Primitive.Title;

export function DialogFullscreen({ className, children, ...props }: ComponentProps<typeof Primitive.Content>) {
  return (
    <Primitive.Portal>
      <Primitive.Content
        data-slot="dialog-content"
        aria-describedby={undefined}
        className={cn("fixed inset-0 z-50 overflow-y-auto overscroll-contain bg-yellow text-navy", className)}
        {...props}
      >
        {children}
      </Primitive.Content>
    </Primitive.Portal>
  );
}
