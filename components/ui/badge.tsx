import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center justify-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium whitespace-nowrap shrink-0",
  {
    variants: {
      variant: {
        default: "border-border bg-foreground/5 text-foreground",
        primary: "border-primary/20 bg-primary/10 text-primary-hover",
        warm: "border-accent-warm/30 bg-accent-warm/10 text-accent-warm",
        sarkasme: "border-label-sarkasme/25 bg-label-sarkasme/10 text-label-sarkasme",
        non: "border-label-non/25 bg-label-non/10 text-label-non",
        outline: "border-border bg-transparent text-foreground/70",
      },
      size: {
        default: "text-xs",
        lg: "text-sm px-3.5 py-1.5",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

function Badge({
  className,
  variant,
  size,
  ...props
}: React.ComponentProps<"span"> & VariantProps<typeof badgeVariants>) {
  return (
    <span
      data-slot="badge"
      className={cn(badgeVariants({ variant, size, className }))}
      {...props}
    />
  );
}

export { Badge, badgeVariants };
