import { useState } from "react";
import { Mic, Paperclip, Send } from "lucide-react";

const VoiceInput = ({ sendMessage }) => {
  const [text, setText] = useState("");

  const handleSend = () => {
    if (!text.trim()) return;
    sendMessage(text);
    setText("");
  };

  return (
    <div className="flex items-center gap-2 rounded-2xl border border-border bg-card p-2 shadow-soft">
      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter") handleSend();
        }}
        placeholder="Ask anything about local stores..."
        className="flex-1 bg-transparent px-3 text-sm text-foreground placeholder:text-muted-foreground outline-none"
      />

      <button type="button" aria-label="Attach file" className="rounded-xl p-2 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground">
        <Paperclip size={18} />
      </button>

      <button type="button" aria-label="Voice input" className="rounded-xl p-2 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground">
        <Mic size={18} />
      </button>

      <button
        type="button"
        onClick={handleSend}
        aria-label="Send message"
        className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-marigold text-white shadow-glow-marigold transition-transform hover:scale-105"
      >
        <Send size={16} />
      </button>
    </div>
  );
};

export default VoiceInput;