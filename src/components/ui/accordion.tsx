"use client";

import { cn } from "cn";
import { ChevronDown } from "lucide-react";
import { Accordion as Primitive } from "radix-ui";
import type { ComponentProps } from "react";

export function Accordion(props: ComponentProps<typeof Primitive.Root>) {
  return <Primitive.Root data-slot="accordion" {...props} />;
}

export function AccordionItem({ className, ...props }: ComponentProps<typeof Primitive.Item>) {
  return <Primitive.Item data-slot="accordion-item" className={cn("rounded-card", className)} {...props} />;
}

export function AccordionTrigger({ className, children, ...props }: ComponentProps<typeof Primitive.Trigger>) {
  return (
    <Primitive.Header>
      <Primitive.Trigger
        data-slot="accordion-trigger"
        className={cn(
          "group flex min-h-16 w-full items-center justify-between gap-5 rounded-card px-6 py-5 text-left font-display text-xl font-semibold md:px-8",
          className,
        )}
        {...props}
      >
        {children}
        <span className="grid size-10 shrink-0 place-items-center rounded-full bg-yellow text-navy transition-transform duration-250 ease-soft group-data-[state=open]:rotate-180">
          <ChevronDown aria-hidden="true" className="size-6" strokeWidth={3} />
        </span>
      </Primitive.Trigger>
    </Primitive.Header>
  );
}

/** forceMount: javob matni HTML’da doim turadi (SEO va JavaScript’siz o‘qish uchun). */
export function AccordionContent({ className, children, ...props }: ComponentProps<typeof Primitive.Content>) {
  return (
    <Primitive.Content forceMount data-slot="accordion-content" className="nojs-show data-[state=closed]:hidden" {...props}>
      <div className={cn("animate-pop-in px-6 pb-6 md:px-8 md:pr-24", className)}>{children}</div>
    </Primitive.Content>
  );
}
