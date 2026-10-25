import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * @param {{ steps: { label: string, timestamp?: string, status: "done"|"active"|"pending" }[] }} props
 */
const Timeline = ({ steps }) => {
  return (
    <ol className="relative">
      {steps.map((step, index) => {
        const isLast = index === steps.length - 1;
        return (
          <li key={step.label} className="relative flex gap-4 pb-8 last:pb-0">
            {!isLast && (
              <span
                className={cn(
                  "absolute left-[15px] top-8 h-full w-0.5",
                  step.status === "done" ? "bg-primary" : "bg-muted"
                )}
                aria-hidden="true"
              />
            )}

            <span
              className={cn(
                "z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-2",
                step.status === "done" && "border-primary bg-primary text-white",
                step.status === "active" &&
                  "border-primary bg-card text-primary ring-4 ring-primary/15",
                step.status === "pending" && "border-border bg-card text-border"
              )}
            >
              {step.status === "done" ? (
                <Check size={16} />
              ) : (
                <span className="h-2.5 w-2.5 rounded-full bg-current" />
              )}
            </span>

            <div className="pt-0.5">
              <p
                className={cn(
                  "font-semibold",
                  step.status === "pending" ? "text-muted-foreground" : "text-foreground"
                )}
              >
                {step.label}
              </p>
              {step.timestamp && (
                <p className="mt-0.5 text-sm text-muted-foreground">{step.timestamp}</p>
              )}
            </div>
          </li>
        );
      })}
    </ol>
  );
};

export default Timeline;
