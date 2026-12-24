import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full font-semibold transition-[color,background-color,border-color,box-shadow] active:shadow-[inset_0_2px_3px_rgb(0_0_0/0.2)] disabled:pointer-events-none disabled:opacity-60",
  {
    variants: {
      variant: {
        primary: "bg-primary text-primary-foreground hover:bg-[#1b3592]",
        /** The main action on the ink bands. */
        light: "bg-ink-foreground text-ink hover:bg-white",
        outline: "border border-foreground/30 bg-transparent text-foreground hover:border-foreground",
        /** A hollow button for the ink bands. */
        inverse: "border border-ink-foreground/45 text-ink-foreground hover:border-ink-foreground",
        ghost: "text-foreground hover:bg-muted",
      },
      size: {
        default: "h-11 px-5 text-[0.95rem]",
        sm: "h-10 px-4 text-sm",
        lg: "h-[3.25rem] px-6 text-base",
        icon: "h-11 w-11",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "default",
    },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";

    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  },
);
Button.displayName = "Button";

export { Button, buttonVariants };
