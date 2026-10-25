
import { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import {
  Sparkles,
  Plus,
  ShoppingBasket,
  UtensilsCrossed,
  Pill,
  Bike,
  MessageSquare,
  Bot,
  Send,
  User,
  Loader2,
  Wifi,
  WifiOff,
} from "lucide-react";
import Container from "@/components/common/Container";
import api from "@/services/api";
import { useAuth } from "@/hooks/useAuth";
import { mockAIResponse } from "@/services/aiService";
import toast from "react-hot-toast";

const QUICK_TOPICS = [
  { label: "Grocery", msg: "Find fresh grocery near me", icon: ShoppingBasket, color: "text-jade" },
  { label: "Food & Meals", msg: "Best food options for dinner", icon: UtensilsCrossed, color: "text-primary" },
  { label: "Pharmacy", msg: "Pharmacies open near me", icon: Pill, color: "text-destructive" },
  { label: "Rides", msg: "Book quick local ride", icon: Bike, color: "text-violet" },
];

const SUGGESTIONS = [
  "Find stores near me with fast delivery",
  "Show me the best rated grocery stores",
  "What are today's best deals?",
  "Compare prices for milk and bread",
];

const INITIAL_MSG = {
  sender: "ai",
  text: "👋 Hello! I'm LocalDukaan AI — your hyperlocal shopping assistant. Ask me about nearby stores, prices, food, pharmacy, or anything local!",
  id: 0,
};

const MessageBubble = ({ msg, isNew }) => {
  const isUser = msg.sender === "user";

  return (
    <motion.div
      initial={isNew ? { opacity: 0, y: 8, scale: 0.97 } : false}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.25 }}
      className={`flex gap-3 ${isUser ? "flex-row-reverse" : ""}`}
    >
      <div
        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-xl text-xs font-bold text-white ${
          isUser
            ? "bg-gradient-marigold shadow-glow-marigold"
            : "bg-gradient-ai shadow-glow-violet"
        }`}
      >
        {isUser ? <User size={14} /> : <Bot size={14} />}
      </div>

      <div
        className={`max-w-[85%] whitespace-pre-wrap break-words rounded-2xl px-4 py-3 text-sm leading-relaxed sm:max-w-[75%] ${
          isUser
            ? "rounded-tr-sm bg-gradient-marigold text-white shadow-glow-marigold"
            : "rounded-tl-sm border border-border bg-card text-foreground shadow-soft"
        }`}
      >
        {msg.text}
      </div>
    </motion.div>
  );
};

const TypingIndicator = () => (
  <motion.div
    initial={{ opacity: 0, y: 6 }}
    animate={{ opacity: 1, y: 0 }}
    className="flex gap-3"
    role="status"
    aria-live="polite"
  >
    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-gradient-ai text-white shadow-glow-violet">
      <Bot size={14} />
    </div>

    <div className="flex items-center gap-1.5 rounded-2xl rounded-tl-sm border border-border bg-card px-4 py-3 shadow-soft">
      {[0, 1, 2].map((i) => (
        <motion.span
          key={i}
          className="h-2 w-2 rounded-full bg-muted-foreground"
          animate={{ y: [0, -4, 0] }}
          transition={{
            duration: 0.6,
            delay: i * 0.15,
            repeat: Infinity,
          }}
        />
      ))}
      <span className="ml-2 text-xs text-muted-foreground">
        LocalDukaan AI is thinking...
      </span>
    </div>
  </motion.div>
);

const Assistant = () => {
  const { isAuthenticated } = useAuth();

  const [messages, setMessages] = useState([INITIAL_MSG]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [useRealAI, setUseRealAI] = useState(true);

  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);
  const loadingRef = useRef(false);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  const sendMessage = async (text) => {
    const trimmed = text.trim();

    // Prevent empty and duplicate requests.
    if (!trimmed || loadingRef.current) return;

    loadingRef.current = true;
    setLoading(true);

    const userMsg = {
      sender: "user",
      text: trimmed,
      id: Date.now(),
    };

    // Capture previous conversation before adding the new message.
    const history = messages
      .slice(-10)
      .map(({ sender, text }) => ({ sender, text }));

    setMessages((prev) => [...prev, userMsg]);
    setInput("");

    try {
      let aiText;

      if (useRealAI) {
        try {
          const { data } = await api.post("/ai/chat", {
            message: trimmed,
            history,
          });

          if (!data?.success || typeof data.reply !== "string" || !data.reply.trim()) {
            throw new Error(data?.message || "AI returned an invalid response.");
          }

          aiText = data.reply.trim();
        } catch (error) {
          console.error("LocalDukaan AI request failed:", error);

          const errorMessage =
            error?.response?.data?.message ||
            "AI is temporarily unavailable. Please try again.";

          // Do not silently replace a real AI response with demo content.
          setMessages((prev) => [
            ...prev,
            {
              sender: "ai",
              text: `⚠️ ${errorMessage}`,
              id: Date.now() + 1,
            },
          ]);

          toast.error("AI response failed. Please try again.");
          return;
        }
      } else {
        // Explicit demo mode only.
        await new Promise((resolve) => setTimeout(resolve, 500));

        const mock = mockAIResponse(trimmed, {});
        aiText = mock.text;
      }

      setMessages((prev) => [
        ...prev,
        {
          sender: "ai",
          text: aiText,
          id: Date.now() + 1,
        },
      ]);
    } catch (error) {
      console.error("Assistant error:", error);

      toast.error("Something went wrong. Please try again.");
    } finally {
      loadingRef.current = false;
      setLoading(false);
      inputRef.current?.focus();
    }
  };

  const handleKeyDown = (event) => {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      sendMessage(input);
    }
  };

  const resetChat = () => {
    if (loadingRef.current) return;

    setMessages([
      {
        ...INITIAL_MSG,
        text: "👋 New conversation! How can I help you find something local today?",
        id: Date.now(),
      },
    ]);

    setInput("");
    inputRef.current?.focus();
  };

  return (
    <section className="min-h-screen bg-muted py-8">
      <Container className="flex flex-col gap-6 lg:flex-row">
        {/* Sidebar */}
        <aside className="hidden w-72 shrink-0 flex-col rounded-3xl border border-border bg-card p-6 shadow-soft lg:flex">
          <div className="flex items-center gap-2 text-sm font-semibold text-primary">
            <Sparkles size={16} />
            LocalDukaan AI
          </div>

          <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-foreground">
            Shopping Assistant
          </h2>

          <div
            className={`mt-3 flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-semibold ${
              useRealAI
                ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
                : "bg-muted text-muted-foreground"
            }`}
          >
            {useRealAI ? <Wifi size={12} /> : <WifiOff size={12} />}
            {useRealAI ? "Gemini AI Mode" : "Local Demo Mode"}
          </div>

          <button
            type="button"
            onClick={resetChat}
            disabled={loading}
            className="mt-5 flex items-center justify-center gap-2 rounded-2xl bg-gradient-marigold py-3 font-semibold text-white shadow-glow-marigold transition-all hover:-translate-y-0.5 disabled:opacity-50"
          >
            <Plus size={18} />
            New Chat
          </button>

          <div className="mt-8">
            <p className="mb-3 text-xs font-bold uppercase tracking-wider text-muted-foreground/70">
              Quick Topics
            </p>

            <div className="space-y-1.5">
              {QUICK_TOPICS.map(({ label, msg, icon: Icon, color }) => (
                <button
                  key={label}
                  type="button"
                  onClick={() => sendMessage(msg)}
                  disabled={loading}
                  className="flex w-full items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground disabled:opacity-50"
                >
                  <Icon size={16} className={color} />
                  {label}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-auto rounded-2xl border border-border bg-muted/60 p-4">
            <p className="flex items-center gap-1.5 text-xs font-semibold text-primary">
              <Sparkles size={14} />
              AI Shopping Tip
            </p>
            <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
              Try: "Compare prices for milk and bread across stores near me"
            </p>
          </div>
        </aside>

        {/* Chat Window */}
        <div className="flex h-[85vh] min-w-0 flex-1 flex-col overflow-hidden rounded-3xl border border-border bg-card shadow-soft">
          {/* Header */}
          <div className="flex items-center gap-3 border-b border-border bg-card px-4 py-5 sm:px-8">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-ai text-white shadow-glow-violet">
              <Bot size={22} />
            </div>

            <div className="min-w-0 flex-1">
              <span className="text-xs font-semibold uppercase tracking-wider text-violet">
                AI Assistant
              </span>
              <h1 className="font-display text-lg font-bold tracking-tight text-foreground sm:text-2xl">
                How can I help you today?
              </h1>
            </div>

            {isAuthenticated && (
              <button
                type="button"
                onClick={() => setUseRealAI((previous) => !previous)}
                disabled={loading}
                title={useRealAI ? "Switch to Demo Mode" : "Switch to Gemini AI"}
                className={`hidden items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-semibold transition-all disabled:opacity-50 sm:flex ${
                  useRealAI
                    ? "bg-jade/10 text-jade"
                    : "bg-muted text-muted-foreground"
                }`}
              >
                {useRealAI ? <Wifi size={13} /> : <WifiOff size={13} />}
                {useRealAI ? "Gemini AI" : "Demo"}
              </button>
            )}
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto bg-muted/30 px-4 py-6 sm:px-8">
            {messages.filter((message) => message.sender === "user").length === 0 && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="mb-8 grid grid-cols-1 gap-3 sm:grid-cols-2"
              >
                {SUGGESTIONS.map((suggestion) => (
                  <button
                    key={suggestion}
                    type="button"
                    onClick={() => sendMessage(suggestion)}
                    disabled={loading}
                    className="rounded-2xl border border-border bg-card p-4 text-left text-sm text-muted-foreground transition-all hover:border-primary/40 hover:bg-primary/5 hover:text-foreground hover:shadow-soft disabled:opacity-50"
                  >
                    <MessageSquare size={14} className="mb-1.5 text-primary" />
                    {suggestion}
                  </button>
                ))}
              </motion.div>
            )}

            <div className="space-y-5">
              {messages.map((msg, index) => (
                <MessageBubble
                  key={msg.id || index}
                  msg={msg}
                  isNew={index === messages.length - 1}
                />
              ))}

              {loading && <TypingIndicator />}

              <div ref={messagesEndRef} />
            </div>
          </div>

          {/* Input Bar */}
          <div className="border-t border-border bg-card px-4 py-4 sm:px-6">
            <form
              onSubmit={(event) => {
                event.preventDefault();
                sendMessage(input);
              }}
              className="flex items-center gap-2 rounded-2xl border border-border bg-card p-2 shadow-soft transition-all focus-within:border-primary/60 focus-within:ring-4 focus-within:ring-primary/10"
            >
              <input
                ref={inputRef}
                id="ai-chat-input"
                value={input}
                onChange={(event) => setInput(event.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Ask anything about local stores..."
                disabled={loading}
                className="min-w-0 flex-1 bg-transparent px-3 text-sm text-foreground outline-none placeholder:text-muted-foreground disabled:opacity-50"
              />

              <button
                type="submit"
                id="ai-send-btn"
                disabled={!input.trim() || loading}
                aria-label={loading ? "AI is responding" : "Send message"}
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-marigold text-white shadow-glow-marigold transition-transform hover:scale-105 disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:scale-100"
              >
                {loading ? (
                  <Loader2 size={16} className="animate-spin" />
                ) : (
                  <Send size={16} />
                )}
              </button>
            </form>

            <p className="mt-2 text-center text-xs text-muted-foreground">
              {loading
                ? "LocalDukaan AI is preparing your response..."
                : "Press Enter to send"}
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default Assistant;
