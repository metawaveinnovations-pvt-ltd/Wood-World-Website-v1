import { useState, useRef, useEffect } from "react";
import { MessageSquare, X, Send, Sparkles, Loader2, Bot, HelpCircle, PhoneCall } from "lucide-react";
import { ChatMessage } from "../types";

interface ConsultationBotProps {
  isOpen: boolean;
  onClose: () => void;
}

export const QUICK_SUGGESTIONS = [
  "Explain Indian Sheesham seasoning standards.",
  "What's the difference between satin beeswax and gloss lacquer?",
  "Tell me showroom location & Autobahn timings in Hyderabad.",
  "Which multi-currency payment options do you support (PKR, USD, Yuan)?"
];

export default function ConsultationBot({ isOpen, onClose }: ConsultationBotProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "welcome-message",
      sender: "bot",
      text: "Greetings. I am Aman, your Bespoke Design Consultant at Wood World Interiors. Ask me anything about our organic seasoning methods, luxury hardwoods, custom heritage designs, or Hyderabad showroom curations.",
      timestamp: new Date()
    }
  ]);
  const [inputText, setInputText] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isLoading]);

  const handleSendMessage = async (text: string) => {
    if (!text.trim() || isLoading) return;

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      sender: "user",
      text,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMsg]);
    setInputText("");
    setIsLoading(true);

    try {
      const response = await fetch("/api/consultation", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: text,
          history: messages.map(m => ({ sender: m.sender, text: m.text }))
        }),
      });

      const data = await response.json();

      if (response.ok && data.text) {
        setMessages(prev => [...prev, {
          id: `bot-${Date.now()}`,
          sender: "bot",
          text: data.text,
          timestamp: new Date()
        }]);
      } else {
        throw new Error(data.error || "Failed invocation stream from consultant backend.");
      }
    } catch (err: any) {
      console.error(err);
      setMessages(prev => [...prev, {
        id: `bot-err-${Date.now()}`,
        sender: "bot",
        text: "Our workshop desk is currently receiving high inquiry volumes. Please directly WhatsApp or call our Senior Workshop Manager on 0339-0088458 or try again shortly.",
        timestamp: new Date()
      }]);
    } finally {
      setIsLoading(false);
    }
  };

  if (!isOpen) {
    return (
      <button
        onClick={onClose}
        className="fixed bottom-6 right-6 z-50 bg-[#1A1A1A] hover:bg-editorial-accent text-white p-4 shadow-none transition-all duration-300 border border-white/10 flex items-center gap-2 cursor-pointer group rounded-none"
      >
        <MessageSquare className="w-5 h-5 text-editorial-accent group-hover:text-white transition-colors" />
        <span className="text-[10px] sm:text-xs font-bold uppercase tracking-widest block font-sans">
          Consult AI Craftsman
        </span>
      </button>
    );
  }

  return (
    <div className="fixed bottom-6 right-6 z-50 w-full max-w-sm sm:max-w-md h-[480px] sm:h-[550px] bg-editorial-bg border border-editorial-text/30 shadow-2xl flex flex-col justify-between overflow-hidden outline-none rounded-none animate-fade-in">
      
      {/* Header Panel */}
      <div className="bg-[#1A1A1A] px-5 py-4 border-b border-white/10 flex items-center justify-between text-white">
        <div className="flex items-center gap-2.5">
          <div className="w-7 h-7 bg-white/5 border border-white/10 flex items-center justify-center rounded-none">
            <Bot className="w-4 h-4 text-editorial-accent" />
          </div>
          <div className="flex flex-col">
            <span className="text-xs font-serif font-bold tracking-widest uppercase text-white">
              Consultant Aman
            </span>
            <span className="text-[9px] text-editorial-accent font-mono tracking-wider flex items-center gap-1">
              <Sparkles className="w-3 h-3 text-emerald-400 animate-pulse" /> 8.2% moisture guide active
            </span>
          </div>
        </div>

        <button
          onClick={onClose}
          className="text-white/80 hover:text-white transition-colors p-1"
          aria-label="Close Chat"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Suggestion & Message Area */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-editorial-bg" ref={scrollRef}>
        
        {/* Render Suggestion Box only if the user hasn't messaged yet */}
        {messages.length === 1 && (
          <div className="p-3 bg-editorial-stone/40 border border-editorial-text/10 space-y-2.5">
            <span className="text-[9px] font-bold text-editorial-accent uppercase tracking-widest flex items-center gap-1">
              <HelpCircle className="w-3.5 h-3.5" /> Frequent Design Inquiries
            </span>
            <div className="flex flex-col gap-1.5">
              {QUICK_SUGGESTIONS.map((sug, i) => (
                <button
                  key={i}
                  onClick={() => handleSendMessage(sug)}
                  className="w-full text-left text-[11px] text-editorial-text hover:text-editorial-accent bg-editorial-bg p-2 border border-editorial-text/10 hover:border-editorial-accent transition-colors rounded-none cursor-pointer"
                >
                  {sug}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Message Bubble Mapping */}
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex flex-col max-w-[85%] ${
              msg.sender === "user" ? "ml-auto items-end" : "mr-auto items-start"
            }`}
          >
            <div
              className={`p-3 text-xs leading-relaxed ${
                msg.sender === "user"
                  ? "bg-[#1A1A1A] text-white"
                  : "bg-editorial-stone/50 text-editorial-text border border-editorial-text/10"
              }`}
            >
              {msg.text}
            </div>
            
            <span className="text-[8px] text-editorial-muted mt-1 font-mono uppercase tracking-wider">
              {msg.sender === "user" ? "Client" : "Aman"} • {msg.timestamp.toLocaleTimeString(undefined, {
                hour: '2-digit',
                minute: '2-digit'
              })}
            </span>
          </div>
        ))}

        {/* Loading Indicator */}
        {isLoading && (
          <div className="flex items-center gap-2 mr-auto bg-editorial-stone/50 border border-editorial-text/10 p-3 text-xs text-editorial-text/35">
            <Loader2 className="w-3.5 h-3.5 animate-spin text-editorial-accent" />
            <span>Consultant is seasoning response...</span>
          </div>
        )}
      </div>

      {/* Input Form */}
      <div className="p-3 bg-editorial-bg border-t border-editorial-text/15 space-y-2">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSendMessage(inputText);
          }}
          className="flex items-center gap-2"
        >
          <input
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            placeholder="Inquire about custom dimensions..."
            className="flex-1 bg-editorial-bg border border-editorial-text/20 text-xs p-3 text-editorial-text focus:border-editorial-accent focus:outline-none rounded-none placeholder-editorial-text/40"
            disabled={isLoading}
          />
          <button
            type="submit"
            className="p-3 bg-[#1A1A1A] hover:bg-editorial-accent text-white transition-all focus:outline-none rounded-none cursor-pointer"
            disabled={isLoading || !inputText.trim()}
          >
            <Send className="w-4 h-4" />
          </button>
        </form>

        <a
          href="https://wa.me/923390088458"
          target="_blank"
          className="flex items-center justify-center gap-1 py-1 text-[9px] font-mono tracking-wider uppercase text-editorial-accent hover:text-editorial-text transition-colors"
        >
          <PhoneCall className="w-3 h-3" /> Connect to direct WhatsApp Showcasefloor Line
        </a>
      </div>

    </div>
  );
}
