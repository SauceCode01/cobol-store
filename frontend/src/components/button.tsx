import type { ComponentProps } from "react";
import { classNames } from "@/lib/class-names";

export type ButtonVariant = "primary" | "secondary";
export type ButtonSize = "md" | "sm";

const baseClassName =
  "inline-flex items-center justify-center gap-2 rounded-full text-sm font-medium transition duration-200 motion-safe:active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-900 disabled:cursor-not-allowed disabled:opacity-40";

const sizeClassNames: Record<ButtonSize, string> = {
  md: "px-6 py-3",
  sm: "px-4 py-2",
};

const variantClassNames: Record<ButtonVariant, string> = {
  primary: "bg-neutral-900 text-white hover:bg-neutral-700",
  secondary: "border border-neutral-300 bg-white text-neutral-900 hover:border-neutral-900",
};

export function buttonClassName(variant: ButtonVariant, size: ButtonSize = "md"): string {
  return classNames(baseClassName, sizeClassNames[size], variantClassNames[variant]);
}

type ButtonProps = ComponentProps<"button"> & { variant?: ButtonVariant; size?: ButtonSize };

export function Button({ variant = "primary", size = "md", className, ...props }: ButtonProps) {
  return <button {...props} className={classNames(buttonClassName(variant, size), className)} />;
}
