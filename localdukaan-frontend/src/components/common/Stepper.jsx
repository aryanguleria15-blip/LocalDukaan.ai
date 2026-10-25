import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * @param {{ steps: string[], currentStep: number }} props - currentStep is 0-indexed
 */
const Stepper = ({ steps, currentStep }) => {
  return (
    <ol className="flex w-full items-center">
      {steps.map((step, index) => {
        const isDone = index < currentStep;
        const isActive = index === currentStep;
        const isLast = index === steps.length - 1;

        return (
          <li key={step} className={cn("flex items-center", !isLast && "flex-1")}>
            <div className="flex flex-col items-center gap-2">
              <span
                className={cn(
                  "flex h-9 w-9 items-center justify-center rounded-full text-sm font-semibold transition-colors",
                  isDone && "bg-primary text-white",
                  isActive && "bg-primary text-white ring-4 ring-primary/15",
                  !isDone && !isActive && "bg-muted text-muted-foreground"
                )}
              >
                {isDone ? <Check size={16} /> : index + 1}
              </span>
              <span
                className={cn(
                  "hidden text-xs font-medium sm:block",
                  isDone || isActive ? "text-foreground" : "text-muted-foreground"
                )}
              >
                {step}
              </span>
            </div>

            {!isLast && (
              <span
                className={cn(
                  "mx-2 h-0.5 flex-1 rounded-full transition-colors sm:mx-4",
                  isDone ? "bg-primary" : "bg-muted"
                )}
              />
            )}
          </li>
        );
      })}
    </ol>
  );
};

export default Stepper;
