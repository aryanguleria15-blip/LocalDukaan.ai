import { Send } from "lucide-react";
import { useState } from "react";

const AIInput = ({ onSend, disabled }) => {
  const [value, setValue] = useState("");
  const submit = () => { if (value.trim() && !disabled) { onSend(value.trim()); setValue(""); } };
  return <div className="flex items-end gap-2 rounded-2xl border border-border bg-background p-2 focus-within:border-violet/50 focus-within:ring-2 focus-within:ring-violet/15">
    <textarea aria-label="Message LocalDukaan AI" rows={1} value={value} disabled={disabled} onChange={(event) => setValue(event.target.value)} onKeyDown={(event) => { if (event.key === "Enter" && !event.shiftKey) { event.preventDefault(); submit(); } }} placeholder="Ask about local shopping..." className="max-h-24 min-h-9 flex-1 resize-none bg-transparent px-2 py-2 text-sm outline-none placeholder:text-muted-foreground disabled:opacity-60" />
    <button type="button" onClick={submit} disabled={disabled || !value.trim()} aria-label="Send message" className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-ai text-white shadow-glow-violet transition hover:scale-105 disabled:cursor-not-allowed disabled:opacity-45"><Send size={16} /></button>
  </div>;
};
export default AIInput;
