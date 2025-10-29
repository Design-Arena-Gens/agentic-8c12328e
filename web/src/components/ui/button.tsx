"use client";

import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { forwardRef, type ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center rounded-2xl font-medium tracking-tight transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 active:scale-[0.99] tactile-tap",
  {
    variants: {
      variant: {
        primary:
          "bg-[var(--color-primary)] text-white shadow-[0_14px_32px_rgba(107,78,255,0.32)] hover:shadow-[0_18px_40px_rgba(107,78,255,0.36)] hover:-translate-y-0.5",
        secondary:
          "bg-white/80 text-[var(--color-neutral)] border border-white/60 hover:bg-white",
        ghost:
          "bg-transparent text-[var(--color-neutral)] hover:bg-white/60 border border-transparent",
      },
      size: {
        default: "px-6 py-3 text-sm",
        compact: "px-4 py-2 text-sm",
        large: "px-7 py-3.5 text-base",
        icon: "p-2",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "default",
    },
  }
);

export type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> &
  VariantProps<typeof buttonVariants> & { asChild?: boolean };

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        ref={ref}
        className={cn(buttonVariants({ variant, size }), className)}
        {...props}
      />
    );
  }
);

Button.displayName = "Button";
