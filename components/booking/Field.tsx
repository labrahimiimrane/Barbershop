import type { ReactNode } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

/** Shared look for native inputs and selects, matching the shadcn Input. */
export const CONTROL_CLASS =
  "h-11 w-full min-w-0 rounded-lg border border-input bg-input/30 px-3 text-base transition-colors outline-none placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:opacity-50 md:text-sm [color-scheme:dark]";

interface FieldProps {
  id: string;
  label: string;
  helper?: ReactNode;
  children: ReactNode;
}

export function Field({ id, label, helper, children }: FieldProps) {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="text-sm font-medium">
        {label}
      </label>
      {children}
      {helper ? (
        <p id={`${id}-help`} className="text-xs text-muted-foreground">
          {helper}
        </p>
      ) : null}
    </div>
  );
}

/** Native <select> styled like Input, with a chevron overlay. */
export function SelectControl({ className, ...props }: React.ComponentProps<"select">) {
  return (
    <div className="relative">
      <select {...props} className={cn(CONTROL_CLASS, "appearance-none pr-9", className)} />
      <ChevronDown
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 right-3 size-4 -translate-y-1/2 text-muted-foreground"
      />
    </div>
  );
}
