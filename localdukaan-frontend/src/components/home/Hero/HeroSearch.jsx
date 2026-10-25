import { useState, useEffect, useRef } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Search, Mic, X, ArrowRight, Store, ShoppingBag } from "lucide-react";
import toast from "react-hot-toast";
import products from "@/pages/Products/productsData";
import stores from "@/pages/Stores/storesData";

const PROMPTS = [
  "Search groceries, food, medicines, electronics...",
  "Try \"fresh milk & groceries\"",
  "Try \"pizza under 30 minutes\"",
  "Try \"paracetamol tablets\"",
  "Try \"wireless earbuds\"",
];

const HeroSearch = () => {
  const navigate = useNavigate();
  const [query, setQuery] = useState("");
  const [promptIndex, setPromptIndex] = useState(0);
  const [isFocused, setIsFocused] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const containerRef = useRef(null);

  // Rotating placeholder
  useEffect(() => {
    if (query) return;
    const interval = setInterval(() => {
      setPromptIndex((i) => (i + 1) % PROMPTS.length);
    }, 3200);
    return () => clearInterval(interval);
  }, [query]);

  // Click outside to close dropdown
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setIsFocused(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Filter products and stores for instant suggestions
  const trimmed = query.trim().toLowerCase();
  const matchingProducts = trimmed
    ? products
        .filter(
          (p) =>
            p.name.toLowerCase().includes(trimmed) ||
            p.category?.toLowerCase().includes(trimmed)
        )
        .slice(0, 4)
    : [];

  const matchingStores = trimmed
    ? stores
        .filter(
          (s) =>
            s.name.toLowerCase().includes(trimmed) ||
            s.category?.toLowerCase().includes(trimmed)
        )
        .slice(0, 2)
    : [];

  const hasSuggestions = isFocused && trimmed.length > 0 && (matchingProducts.length > 0 || matchingStores.length > 0);

  const handleSearchSubmit = (e) => {
    if (e) e.preventDefault();
    if (!trimmed) return;
    setIsFocused(false);
    navigate(`/products?q=${encodeURIComponent(trimmed)}`);
  };

  // Voice Search handler
  const handleVoiceSearch = () => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      toast("Voice search not supported on this browser. Try Chrome/Edge!", { icon: "🎤" });
      return;
    }

    try {
      const recognition = new SpeechRecognition();
      recognition.lang = "en-IN";
      recognition.interimResults = false;

      recognition.onstart = () => {
        setIsListening(true);
        toast("Listening... Speak now!", { icon: "🎙️" });
      };

      recognition.onresult = (event) => {
        const spoken = event.results[0][0].transcript;
        setQuery(spoken);
        setIsListening(false);
        navigate(`/products?q=${encodeURIComponent(spoken.trim())}`);
      };

      recognition.onerror = () => {
        setIsListening(false);
        toast.error("Could not recognize voice. Please try typing.");
      };

      recognition.onend = () => {
        setIsListening(false);
      };

      recognition.start();
    } catch {
      setIsListening(false);
    }
  };

  return (
    <div ref={containerRef} className="relative w-full max-w-[640px] mt-8">
      <form
        onSubmit={handleSearchSubmit}
        className="group flex w-full items-center rounded-2xl border border-border bg-card px-4 py-3 shadow-card transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lifted focus-within:border-primary focus-within:ring-4 focus-within:ring-primary/15"
      >
        <button
          type="submit"
          aria-label="Submit search"
          className="shrink-0 text-muted-foreground transition-colors group-focus-within:text-primary hover:text-primary cursor-pointer"
        >
          <Search className="h-5 w-5" />
        </button>

        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => setIsFocused(true)}
          placeholder={PROMPTS[promptIndex]}
          className="flex-1 bg-transparent px-4 text-[15px] text-foreground outline-none placeholder:text-muted-foreground/80 placeholder:transition-opacity"
        />

        {query && (
          <button
            type="button"
            onClick={() => setQuery("")}
            className="mr-2 text-muted-foreground hover:text-foreground cursor-pointer p-1"
            aria-label="Clear search"
          >
            <X className="h-4 w-4" />
          </button>
        )}

        <button
          type="button"
          onClick={handleVoiceSearch}
          aria-label="Search by voice"
          className={`rounded-xl p-2.5 text-white shadow-glow-marigold transition-all duration-300 hover:scale-110 active:scale-95 cursor-pointer ${
            isListening ? "bg-red-500 animate-pulse" : "bg-gradient-marigold"
          }`}
        >
          <Mic className="h-[18px] w-[18px]" />
        </button>
      </form>

      {/* Autocomplete / Instant Suggestions Dropdown */}
      {hasSuggestions && (
        <div className="absolute left-0 right-0 top-full mt-2 z-50 overflow-hidden rounded-2xl border border-border bg-card shadow-lifted backdrop-blur-md">
          {matchingProducts.length > 0 && (
            <div className="p-3">
              <p className="px-2 pb-1.5 text-xs font-semibold uppercase tracking-wider text-muted-foreground flex items-center gap-1.5">
                <ShoppingBag size={12} className="text-primary" /> Products
              </p>
              <div className="space-y-1">
                {matchingProducts.map((product) => (
                  <Link
                    key={product.id}
                    to={`/products/${product.id}`}
                    onClick={() => setIsFocused(false)}
                    className="flex items-center gap-3 rounded-xl p-2 transition-colors hover:bg-muted group"
                  >
                    <img
                      src={product.image}
                      alt={product.name}
                      className="h-10 w-10 rounded-lg object-cover border border-border shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-foreground truncate group-hover:text-primary">
                        {product.name}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        ₹{product.price} • {product.category}
                      </p>
                    </div>
                    <ArrowRight size={14} className="text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
                  </Link>
                ))}
              </div>
            </div>
          )}

          {matchingStores.length > 0 && (
            <div className="p-3 border-t border-border bg-muted/30">
              <p className="px-2 pb-1.5 text-xs font-semibold uppercase tracking-wider text-muted-foreground flex items-center gap-1.5">
                <Store size={12} className="text-jade" /> Stores
              </p>
              <div className="space-y-1">
                {matchingStores.map((store) => (
                  <Link
                    key={store.id}
                    to={`/store/${store.id}`}
                    onClick={() => setIsFocused(false)}
                    className="flex items-center justify-between rounded-xl p-2 transition-colors hover:bg-card group"
                  >
                    <div>
                      <p className="text-sm font-semibold text-foreground group-hover:text-primary">
                        {store.name}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {store.category} • ⭐ {store.rating} ({store.delivery} mins)
                      </p>
                    </div>
                    <span className="text-xs text-primary font-medium flex items-center gap-1">
                      Visit Store <ArrowRight size={12} />
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          )}

          <div className="border-t border-border p-2 bg-muted/60 text-center">
            <button
              type="button"
              onClick={handleSearchSubmit}
              className="w-full py-1.5 text-xs font-semibold text-primary hover:underline flex items-center justify-center gap-1 cursor-pointer"
            >
              See all results for "{trimmed}" <ArrowRight size={12} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default HeroSearch;
