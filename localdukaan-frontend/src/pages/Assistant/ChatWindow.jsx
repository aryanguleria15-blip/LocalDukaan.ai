import MessageBubble from "./MessageBubble";
import PromptSuggestions from "./PromptSuggestions";
import VoiceInput from "./VoiceInput";
import { Bot } from "lucide-react";

const ChatWindow = ({ messages, sendMessage }) => {
  return (
    <div className="flex h-[80vh] flex-1 flex-col overflow-hidden rounded-3xl border border-border bg-card shadow-soft">
      {/* Header */}
      <div className="flex items-center gap-3 border-b border-border bg-card px-6 py-5 sm:px-8">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-ai text-white shadow-glow-violet">
          <Bot size={20} />
        </div>
        <div>
          <span className="text-xs font-semibold uppercase tracking-wider text-primary">
            AI Assistant
          </span>
          <h1 className="font-display text-xl font-bold tracking-tight text-foreground sm:text-2xl">
            How can I help you today?
          </h1>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto bg-muted/40 px-4 py-6 sm:px-8">
        {messages.filter((msg) => msg.sender === "user").length === 0 && (
          <PromptSuggestions />
        )}

        <div className="mt-6 space-y-5">
          {messages.map((msg, index) => (
            <MessageBubble
              key={index}
              sender={msg.sender}
              message={msg.text}
            />
          ))}
        </div>
      </div>

      {/* Input */}
      <div className="border-t border-border bg-card px-4 py-4 sm:px-6">
        <VoiceInput sendMessage={sendMessage} />
      </div>
    </div>
  );
};

export default ChatWindow;