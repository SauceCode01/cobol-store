"use client";

import { MinusIcon, PlusIcon } from "@/components/icons";

const stepClassName =
  "grid size-11 place-items-center rounded-full transition hover:bg-neutral-100 focus-visible:outline-2 focus-visible:outline-neutral-900 disabled:opacity-40 disabled:hover:bg-transparent";

type QuantityStepperProps = {
  value: number;
  max: number;
  onChange: (value: number) => void;
};

export function QuantityStepper({ value, max, onChange }: QuantityStepperProps) {
  return (
    <div className="inline-flex items-center rounded-full border border-neutral-300">
      <button
        type="button"
        aria-label="Decrease quantity"
        className={stepClassName}
        disabled={value <= 1}
        onClick={() => onChange(value - 1)}
      >
        <MinusIcon className="size-4" />
      </button>
      <span aria-live="polite" className="w-10 text-center tabular-nums">
        {value}
      </span>
      <button
        type="button"
        aria-label="Increase quantity"
        className={stepClassName}
        disabled={value >= max}
        onClick={() => onChange(value + 1)}
      >
        <PlusIcon className="size-4" />
      </button>
    </div>
  );
}
