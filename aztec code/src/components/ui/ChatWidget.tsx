import { useState, useRef, useEffect } from "react";
import { MessageCircle, X, Send } from "lucide-react";

export function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { role: "assistant", content: "Welcome to Aztec Vitalis. How can we assist with your protocol today?" }
  ]);
  const [input, setInput] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isOpen]);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;
    
    setMessages(prev => [...prev, { role: "user", content: input }]);
    setInput("");
    
    // Simulate AI knowledge base reply
    setTimeout(() => {
      setMessages(prev => [...prev, { 
        role: "assistant", 
        content: "Our AI knowledge base is currently being configured. Once connected, it will be able to answer all questions regarding our peptide protocols and synthesis methods." 
      }]);
    }, 1000);
  };

  return (
    <>
      {/* Chat Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 z-50 flex h-[52px] w-[52px] items-center justify-center rounded-full bg-gold text-black shadow-[0_4px_20px_rgba(201,168,76,0.4)] transition-transform hover:scale-105"
      >
        {isOpen ? <X className="h-6 w-6" /> : <MessageCircle className="h-6 w-6" />}
      </button>

      {/* Chat Window */}
      {isOpen && (
        <div className="fixed bottom-[90px] right-6 z-50 flex h-[480px] w-[340px] flex-col overflow-hidden rounded-[6px] border border-gold-line bg-card shadow-2xl sm:w-[380px]">
          {/* Header */}
          <div className="bg-secondary px-5 py-4 border-b border-border">
            <h3 className="font-display text-[15px] font-bold text-foreground">Aztec Vitalis Support</h3>
            <p className="text-[11px] text-muted-foreground">Trained on our clinical knowledge base</p>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-5 space-y-4">
            {messages.map((msg, i) => (
              <div key={i} className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}>
                <div className={`max-w-[85%] rounded-[6px] px-4 py-2.5 text-[13px] leading-[1.6] ${
                  msg.role === "user" 
                    ? "bg-gold text-black rounded-tr-none" 
                    : "bg-secondary border border-border text-foreground rounded-tl-none"
                }`}>
                  {msg.content}
                </div>
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <form onSubmit={handleSend} className="border-t border-border bg-card p-4 flex gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about our protocols..."
              className="flex-1 bg-secondary border border-border rounded-[3px] px-3 py-2 text-[13px] text-foreground outline-none focus:border-gold transition-colors"
            />
            <button 
              type="submit"
              className="bg-gold text-black px-3.5 py-2 rounded-[3px] flex items-center justify-center hover:bg-gold-hover transition-colors"
            >
              <Send className="h-4 w-4" />
            </button>
          </form>
        </div>
      )}
    </>
  );
}
