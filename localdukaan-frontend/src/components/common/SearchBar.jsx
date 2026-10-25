import { useEffect, useState } from "react";
import { Search, Mic, X } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Generic, reusable search input.
 *
 * @param {object} props
 * @param {string} props.value - the committed/external value
 * @param {(value: string) => void} props.onChange - called (debounced) as the user types
 * @param {string} [props.placeholder]
 * @param {boolean} [props.showVoice] - show a mic affordance (visual only, no speech API wired yet)
 * @param {"lg"|"md"} [props.size]
 * @param {string} [props.className]
 */
const SearchBar = ({
  value,
  onChange,
  placeholder = "Search...",
  showVoice = true,
  size = "lg",
  className = "",
}) => {
  const [internalValue, setInternalValue] = useState(value ?? "");

  useEffect(() => {
    const timeout = setTimeout(() => {
      if (internalValue !== value) onChange(internalValue);
    }, 250);
    return () => clearTimeout(timeout);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [internalValue]);

  const isLarge = size === "lg";

  return (
    <div
      className={cn(
        "group flex items-center rounded-2xl border border-border bg-card shadow-card transition-all duration-300 hover:shadow-lifted focus-within:border-primary focus-within:ring-4 focus-within:ring-primary/15",
        isLarge ? "px-5 py-4" : "px-4 py-3",
        className
      )}
    >
      <Search
        size={isLarge ? 22 : 18}
        className="shrink-0 text-muted-foreground transition-colors duration-300 group-focus-within:text-primary"
        aria-hidden="true"
      />

      <input
        type="text"
        value={internalValue}
        onChange={(event) => setInternalValue(event.target.value)}
        placeholder={placeholder}
        aria-label={placeholder}
        className={cn(
          "flex-1 bg-transparent px-4 text-foreground outline-none placeholder:text-muted-foreground",
          isLarge ? "text-lg" : "text-[15px]"
        )}
      />

      {internalValue && (
        <button
          type="button"
          onClick={() => setInternalValue("")}
          aria-label="Clear search"
          className="mr-1 rounded-lg p-1.5 text-muted-foreground transition-colors hover:bg-muted hover:text-muted-foreground"
        >
          <X size={16} />
        </button>
      )}

      {showVoice && (
        <button
          type="button"
          aria-label="Search by voice"
          className={cn(
            "rounded-xl bg-primary text-white shadow-card transition-all duration-300 hover:scale-110 hover:bg-primary/90 active:scale-95",
            isLarge ? "p-3" : "p-2"
          )}
        >
          <Mic size={isLarge ? 18 : 16} />
        </button>
      )}
    </div>
  );
};

export default SearchBar;
