import { cva, type VariantProps } from "class-variance-authority";
import { useId } from "react";
import { cn } from "@/lib/utils/cn";

const inputVariants = cva(
  "w-full rounded-control border bg-surface text-foreground placeholder:text-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:opacity-50",
  {
    variants: {
      size: { sm: "h-9 px-3 text-sm", md: "h-10 px-3 text-sm", lg: "h-12 px-4 text-base" },
      state: { default: "border-border", error: "border-danger" },
    },
    defaultVariants: { size: "md", state: "default" },
  },
);

export type TextFieldProps = Omit<React.ComponentProps<"input">, "size"> &
  Pick<VariantProps<typeof inputVariants>, "size"> & {
    label: string;
    error?: string;
  };

export function TextField({
  label,
  error,
  size,
  className,
  id,
  ...props
}: TextFieldProps) {
  const autoId = useId();
  const inputId = id ?? autoId;
  const errorId = `${inputId}-error`;

  return (
    <div className="flex flex-col gap-1">
      <label htmlFor={inputId} className="text-sm font-medium">
        {label}
      </label>
      <input
        id={inputId}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errorId : undefined}
        className={cn(
          inputVariants({ size, state: error ? "error" : "default" }),
          className,
        )}
        {...props}
      />
      {error && (
        <p id={errorId} className="text-sm text-danger">
          {error}
        </p>
      )}
    </div>
  );
}
