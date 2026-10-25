import { forwardRef } from "react";
import { cn } from "@/lib/utils";

/**
 * Labeled input wrapper. Spreads extra props (e.g. react-hook-form's
 * `register(...)` output) directly onto the <input>.
 */
const FormField = forwardRef(
  ({ label, id, error, type = "text", icon: Icon, className = "", ...inputProps }, ref) => {
    return (
      <div className={className}>
        <label htmlFor={id} className="mb-1.5 block text-sm font-medium text-foreground">
          {label}
        </label>

        <div className="relative">
          {Icon && (
            <Icon
              size={17}
              className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground"
              aria-hidden="true"
            />
          )}
          <input
            id={id}
            type={type}
            ref={ref}
            aria-invalid={Boolean(error)}
            aria-describedby={error ? `${id}-error` : undefined}
            className={cn(
              "w-full rounded-xl border bg-card py-3 text-foreground outline-none transition-all duration-300 placeholder:text-muted-foreground",
              Icon ? "pl-11 pr-4" : "px-4",
              error
                ? "border-destructive/40 focus:border-destructive focus:ring-4 focus:ring-destructive/15"
                : "border-border focus:border-primary focus:ring-4 focus:ring-primary/15"
            )}
            {...inputProps}
          />
        </div>

        {error && (
          <p id={`${id}-error`} className="mt-1.5 text-xs font-medium text-destructive">
            {error}
          </p>
        )}
      </div>
    );
  }
);

FormField.displayName = "FormField";

export default FormField;
