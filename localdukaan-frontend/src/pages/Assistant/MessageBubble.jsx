import { Bot, User } from "lucide-react";
import { cn } from "@/lib/utils";

const MessageBubble = ({ sender, message }) => {
  const isUser = sender === "user";

  return (
    <div className={cn("flex gap-3", isUser ? "justify-end" : "justify-start")}>
      {!isUser && (
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-ai text-white shadow-glow-violet">
          <Bot size={18} />
        </div>
      )}

      <div
        className={cn(
          "max-w-[82%] rounded-2xl px-5 py-3.5 text-sm shadow-soft sm:max-w-[68%]",
          isUser
            ? "bg-gradient-marigold font-medium text-white"
            : "border border-border bg-card text-foreground"
        )}
      >
        {message}
      </div>

      {isUser && (
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-ink text-white">
          <User size={18} />
        </div>
      )}
    </div>
  );
};

export default MessageBubble;