/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { MessageSquarePlus, Terminal, X, Minus, Send, Cpu, Activity } from "lucide-react";

const INITIAL_MESSAGES = [
  { id: 1, text: "How may I help you?", type: "received" as const, time: new Date().toLocaleString([], { 
    year: 'numeric', 
    month: '2-digit', 
    day: '2-digit',
    hour: '2-digit', 
    minute: '2-digit',
    second: '2-digit',
    hour12: false 
  }) },
];

function ChatWindow({ 
  isOpen, 
  onClose,
  onMinimize,
  messages,
  setMessages 
}: { 
  isOpen: boolean; 
  onClose: () => void;
  onMinimize: () => void;
  messages: any[];
  setMessages: (msgs: any) => void;
}) {
  const [inputValue, setInputValue] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    if (isOpen) {
      const timer = setTimeout(() => {
        scrollToBottom();
      }, 100);
      return () => clearTimeout(timer);
    }
  }, [isOpen, messages]);

  const handleSend = async () => {
    if (!inputValue.trim() || isLoading) return;

    const userMessageText = inputValue;
    const timestamp = new Date().toLocaleString([], { 
      year: 'numeric', 
      month: '2-digit', 
      day: '2-digit',
      hour: '2-digit', 
      minute: '2-digit',
      second: '2-digit',
      hour12: false 
    });

    const userMsg = {
      id: Date.now(),
      text: userMessageText,
      type: "sent" as const,
      time: timestamp,
    };

    const newMessages = [...messages, userMsg];
    setMessages(newMessages);
    setInputValue("");
    setIsLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ 
          message: userMessageText,
          history: messages.slice(-10) // Send last 10 messages for context
        }),
      });

      const data = await response.json();
      
      const aiMsg = {
        id: Date.now() + 1,
        text: data.reply || "AI RESPONSE MALFUNCTION.",
        type: "received" as const,
        time: new Date().toLocaleString([], { 
          year: 'numeric', 
          month: '2-digit', 
          day: '2-digit',
          hour: '2-digit', 
          minute: '2-digit',
          second: '2-digit',
          hour12: false 
        }),
      };

      setMessages((prev: any) => [...prev, aiMsg]);
    } catch (error) {
      console.error("Chat Error:", error);
      const errorMsg = {
        id: Date.now() + 1,
        text: "CONNECTION INTERRUPTED. RETRYING...",
        type: "received" as const,
        time: timestamp,
      };
      setMessages((prev: any) => [...prev, errorMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, scale: 0.8, y: 20, x: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0, x: 0 }}
          exit={{ opacity: 0, scale: 0.8, y: 20, x: 20 }}
          className="fixed bottom-24 right-4 md:right-8 w-[calc(100vw-2rem)] md:w-[400px] h-[500px] max-h-[calc(100vh-140px)] glass-dark border border-white/10 rounded-3xl shadow-[0_0_50px_rgba(0,0,0,0.5)] flex flex-col overflow-hidden z-[2001] bg-[#0A0F1E]"
        >
          {/* Top Bar */}
          <div className="px-5 py-4 bg-black/40 border-b border-white/5 flex justify-between items-center bg-gradient-to-r from-[#6366F1]/10 to-transparent flex-shrink-0">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-[#6366F1] animate-pulse" />
              <span className="text-[10px] font-mono text-white/50 font-black uppercase tracking-widest">Secure_Comm_V4.2</span>
            </div>
            <div className="flex items-center gap-3">
              <button 
                onClick={onMinimize}
                className="text-white/30 hover:text-white transition-colors p-1 hover:bg-white/5 rounded" 
                title="Minimize"
              >
                <Minus className="w-4 h-4" />
              </button>
              <button 
                onClick={onClose} 
                className="text-white/30 hover:text-[#EF4444] transition-colors p-1 hover:bg-[#EF4444]/10 rounded" 
                title="Close and Clear"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Messages Area */}
          <div className="flex-1 overflow-y-auto p-5 space-y-4 scrollbar-thin scrollbar-thumb-white/5">
            {messages.map((msg) => (
              <div 
                key={msg.id} 
                className={`flex flex-col ${msg.type === "sent" ? "items-end" : "items-start"}`}
              >
                <div className={`
                  max-w-[85%] px-4 py-3 rounded-2xl text-[11px] font-mono font-bold tracking-tight shadow-lg
                  ${msg.type === "sent" 
                    ? "bg-[#6366F1] text-black rounded-tr-none" 
                    : "bg-white/5 border border-white/10 text-[#06B6D4] rounded-tl-none"}
                `}>
                  {msg.text}
                </div>
                <span className="text-[8px] font-mono text-white/20 mt-1 uppercase tracking-tighter">
                  {msg.time}
                </span>
              </div>
            ))}
            {isLoading && (
              <div className="flex flex-col items-start">
                <div className="bg-white/5 border border-white/10 text-[#06B6D4] max-w-[85%] px-4 py-3 rounded-2xl rounded-tl-none text-[11px] font-mono font-bold tracking-tight shadow-lg flex gap-1">
                   <motion.span animate={{ opacity: [0.2, 1, 0.2] }} transition={{ duration: 1, repeat: Infinity }}>.</motion.span>
                   <motion.span animate={{ opacity: [0.2, 1, 0.2] }} transition={{ duration: 1, repeat: Infinity, delay: 0.2 }}>.</motion.span>
                   <motion.span animate={{ opacity: [0.2, 1, 0.2] }} transition={{ duration: 1, repeat: Infinity, delay: 0.4 }}>.</motion.span>
                </div>
                <span className="text-[8px] font-mono text-white/20 mt-1 uppercase tracking-tighter">
                  SYSTEM_THINKING...
                </span>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Bottom Bar: Message Input */}
          <div className="p-4 bg-black/40 border-t border-white/5 flex-shrink-0">
             <div className="flex items-center gap-3 glass-dark border border-white/10 rounded-xl p-2 pl-4 focus-within:border-[#6366F1]/50 transition-colors">
               <div className="flex-1">
                 <input 
                   type="text"
                   value={inputValue}
                   onChange={(e) => setInputValue(e.target.value)}
                   onKeyDown={(e) => e.key === "Enter" && handleSend()}
                   placeholder="TYPE MESSAGE..."
                   className="w-full bg-transparent border-none outline-none text-white text-xs font-mono placeholder:text-white/10 py-1"
                 />
               </div>
               <button 
                 onClick={handleSend}
                 disabled={isLoading}
                 className={`w-10 h-10 rounded-lg flex items-center justify-center text-black transition-all shadow-[0_0_15px_rgba(99,102,241,0.3)] ${isLoading ? "bg-[#6366F1]/50 cursor-not-allowed" : "bg-[#6366F1] hover:bg-[#818CF8]"}`}
               >
                 {isLoading ? (
                   <motion.div animate={{ rotate: 360 }} transition={{ duration: 1, repeat: Infinity, ease: "linear" }}>
                      <Activity className="w-4 h-4" />
                   </motion.div>
                 ) : (
                   <Send className="w-4 h-4" />
                 )}
               </button>
             </div>
             
             {/* Hardware Status HUD */}
             <div className="flex justify-between items-center mt-3 px-1">
                <div className="flex items-center gap-2">
                  <Activity className="w-3 h-3 text-[#06B6D4] opacity-50" />
                  <span className="text-[8px] font-mono text-white/20 uppercase tracking-widest">Link: Stable</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[8px] font-mono text-white/20 uppercase tracking-widest">Enc: 256-BIT AES</span>
                  <Cpu className="w-3 h-3 text-[#6366F1] opacity-50" />
                </div>
             </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default function ChatButton() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState(INITIAL_MESSAGES);

  const handleCloseAndClear = () => {
    setIsOpen(false);
    // Use a small timeout to let exit animation finish before wiping
    setTimeout(() => {
      setMessages(INITIAL_MESSAGES);
    }, 300);
  };

  const handleMinimize = () => {
    setIsOpen(false);
  };

  return (
    <>
      <motion.div
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 2, type: "spring" }}
        className="fixed bottom-8 right-8 z-[2000]"
      >
        <motion.button
          onClick={() => setIsOpen(!isOpen)}
          whileHover={{ scale: 1.1, rotate: 5, boxShadow: "0 0 40px rgba(99,102,241,0.6)" }}
          whileTap={{ scale: 0.9 }}
          className={`relative group w-14 h-14 md:w-16 md:h-16 rounded-2xl flex items-center justify-center border border-white/20 transition-all 
            ${isOpen ? "bg-[#EF4444] hover:bg-[#F87171] shadow-[0_0_30px_rgba(239,68,68,0.4)]" : "bg-[#6366F1] hover:bg-[#818CF8] shadow-[0_0_30px_rgba(99,102,241,0.4)]"}`}
        >
          {isOpen ? (
            <X className="w-6 h-6 md:w-8 h-8 text-white" />
          ) : (
            <MessageSquarePlus className="w-6 h-6 md:w-8 h-8 text-black" />
          )}
          
          {/* Pulse effect */}
          {!isOpen && (
            <div className="absolute inset-0 rounded-2xl border-2 border-[#6366F1] animate-ping opacity-20 pointer-events-none" />
          )}
        </motion.button>

        {/* Connection status dot */}
        <div className={`absolute -top-1 -right-1 w-4 h-4 rounded-full border-4 border-[#020617] animate-pulse 
          ${isOpen ? "bg-[#EF4444]" : "bg-[#06B6D4]"}`} 
        />
      </motion.div>

      <ChatWindow 
        isOpen={isOpen} 
        onClose={handleCloseAndClear}
        onMinimize={handleMinimize}
        messages={messages}
        setMessages={setMessages}
      />
    </>
  );
}
