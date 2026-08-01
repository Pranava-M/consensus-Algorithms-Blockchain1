"use client";

import * as AccordionPrimitive from "@radix-ui/react-accordion";
import { Plus } from "lucide-react";
import { cn } from "@/lib/utils";

export const Accordion = AccordionPrimitive.Root;

export function AccordionItem({
  className,
  ...props
}: React.ComponentPropsWithoutRef<typeof AccordionPrimitive.Item>) {
  return (
    <AccordionPrimitive.Item
      className={cn(
        "glass overflow-hidden rounded-2xl border border-ink-900/10 transition-colors data-[state=open]:border-accent/30",
        className
      )}
      {...props}
    />
  );
}

export function AccordionTrigger({
  className,
  children,
  ...props
}: React.ComponentPropsWithoutRef<typeof AccordionPrimitive.Trigger>) {
  return (
    <AccordionPrimitive.Header className="flex">
      <AccordionPrimitive.Trigger
        data-cursor-hover
        className={cn(
          "group flex flex-1 items-center justify-between gap-4 px-6 py-5 text-left text-[15px] font-medium text-ink-700 transition-colors hover:text-ink-900",
          className
        )}
        {...props}
      >
        {children}
        <Plus className="h-4 w-4 shrink-0 text-accent transition-transform duration-300 group-data-[state=open]:rotate-45" />
      </AccordionPrimitive.Trigger>
    </AccordionPrimitive.Header>
  );
}

export function AccordionContent({
  className,
  children,
  ...props
}: React.ComponentPropsWithoutRef<typeof AccordionPrimitive.Content>) {
  return (
    <AccordionPrimitive.Content
      className={cn(
        "overflow-hidden px-6 text-[14px] leading-[1.75] text-ink-500 data-[state=open]:animate-accordion-down data-[state=closed]:animate-accordion-up data-[state=open]:pb-6",
        className
      )}
      {...props}
    >
      {children}
    </AccordionPrimitive.Content>
  );
}
