"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

export interface SeparatorProps extends React.HTMLAttributes<HTMLDivElement> {
  orientation?: "horizontal" | "vertical";
  className?: string;
}

export function Separator({
  className,
  orientation = "horizontal",
  ...props
}: SeparatorProps) {
  return (
    <div
      className={cn(
        "shrink-0 bg-border",
        orientation === "horizontal" ? "h-[1px] w-full" : "h-full w-[1px]",
        className
      )}
      {...props}
    />
  );
}

export interface LabelProps extends React.LabelHTMLAttributes<HTMLLabelElement> {
  className?: string;
}

export function Label({ className, ...props }: LabelProps) {
  return (
    <label
      className={cn("text-sm font-medium text-foreground", className)}
      {...props}
    />
  );
}

export interface SwitchProps
  extends React.InputHTMLAttributes<HTMLInputElement> {
  checked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
  className?: string;
}

export function Switch({
  className,
  checked,
  onCheckedChange,
  ...props
}: SwitchProps) {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onCheckedChange?.(e.target.checked);
  };

  return (
    <span
      className={cn(
        "relative inline-block shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50",
        "data-[state=checked]:bg-primary data-[state=unchecked]:bg-input",
        className
      )}
    >
      <input
        type="checkbox"
        role="switch"
        checked={checked}
        onChange={handleChange}
        className={cn(
          "sr-only peer",
          "data-[state=checked]:after:translate-x-full data-[state=unchecked]:after:translate-x-0",
          "after:absolute after:left-[2px] after:top-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all disabled:peer-checked:after:bg-primary-disabled",
          "peer-focus:outline-none"
        )}
        {...props}
      />
    </span>
  );
}

export interface ToggleProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  pressed?: boolean;
  className?: string;
}

export function Toggle({ className, pressed, ...props }: ToggleProps) {
  return (
    <button
      className={cn(
        "inline-flex items-center shrink-0 cursor-pointer rounded-full border border-transparent bg-transparent px-2 py-1 text-xs font-semibold transition-colors hover:bg-accent data-[state=on]:bg-accent data-[state=on]:text-accent-foreground",
        pressed ? "data-[state=on]:bg-accent data-[state=on]:text-accent-foreground" : "",
        className
      )}
      {...props}
    />
  );
}
