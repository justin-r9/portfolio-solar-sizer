import { useState, useRef, useEffect } from "react";
import { X, Send } from "lucide-react";
import { Vendor } from "@/lib/vendors";
import { SystemResult } from "@/lib/calculations";

interface VendorChatModalProps {
    vendor: Vendor | null;
    result: SystemResult | null;
    isOpen: boolean;
    onClose: () => void;
}

interface Message {
    id: string;
    sender: 'user' | 'vendor';
    text: string;
    timestamp: Date;
}

export function VendorChatModal({ vendor, result, isOpen, onClose }: VendorChatModalProps) {
    const [messages, setMessages] = useState<Message[]>([]);
    const [inputText, setInputText] = useState("");
    const endOfMessagesRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (isOpen && vendor && messages.length === 0) {
            // Initial auto-message
            const initialText = `Hello! I'm interested in a ${result?.inverter.rating_kva || 5}kVA system. My estimated total load is ${result?.total_running_watts || 2000}W. Are you available to discuss a custom quote?`;
            
            setTimeout(() => {
                setMessages([
                    {
                        id: "m1",
                        sender: 'user',
                        text: initialText,
                        timestamp: new Date()
                    }
                ]);
            }, 0);

            // Fake vendor reply
            setTimeout(() => {
                setMessages(prev => [...prev, {
                    id: "m2",
                    sender: 'vendor',
                    text: `Hi there! Yes, we have standard tier components in stock. I'll review your specs. What state are you located in?`,
                    timestamp: new Date()
                }]);
            }, 1500);
        }
    }, [isOpen, vendor, result, messages.length]);

    useEffect(() => {
        endOfMessagesRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages]);

    if (!isOpen || !vendor) return null;

    const handleSend = (e: React.FormEvent) => {
        e.preventDefault();
        if (!inputText.trim()) return;

        const newMsg: Message = {
            id: Date.now().toString(),
            sender: 'user',
            text: inputText,
            timestamp: new Date()
        };

        setMessages(prev => [...prev, newMsg]);
        setInputText("");

        // Fake reply
        setTimeout(() => {
            setMessages(prev => [...prev, {
                id: (Date.now() + 1).toString(),
                sender: 'vendor',
                text: "Thanks for the information. I will get back to you shortly with more details.",
                timestamp: new Date()
            }]);
        }, 2000);
    };

    return (
        <div className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center bg-black/60 backdrop-blur-sm p-0 sm:p-4 animate-in fade-in duration-200">
            <div className="bg-white w-full h-full sm:h-auto sm:max-h-[80vh] sm:max-w-md flex flex-col sm:border-4 border-foreground sm:shadow-hard-lg relative">
                
                {/* Header */}
                <div className="bg-foreground text-white p-4 flex justify-between items-center flex-shrink-0">
                    <div>
                        <h2 className="text-lg font-bold uppercase tracking-wider font-display flex items-center gap-2">
                            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                            {vendor.name}
                        </h2>
                        <span className="text-[10px] font-mono opacity-70">Typically replies in a few minutes</span>
                    </div>
                    <button onClick={onClose} className="hover:bg-white/20 p-1 rounded transition-colors cursor-pointer">
                        <X className="w-6 h-6" />
                    </button>
                </div>

                {/* Chat Area */}
                <div className="flex-1 overflow-y-auto p-4 bg-surface flex flex-col gap-4">
                    <div className="text-center text-xs font-mono text-foreground/50 bg-white border-2 border-foreground/20 py-1 rounded">
                        Chat started. Messages disappear on refresh.
                    </div>
                    
                    {messages.map((msg) => (
                        <div key={msg.id} className={`flex flex-col max-w-[80%] ${msg.sender === 'user' ? 'self-end items-end' : 'self-start items-start'}`}>
                            <div className={`p-3 border-2 border-foreground text-sm font-medium ${msg.sender === 'user' ? 'bg-primary text-foreground rounded-tl-lg rounded-tr-lg rounded-bl-lg' : 'bg-white text-foreground rounded-tl-lg rounded-tr-lg rounded-br-lg'}`}>
                                {msg.text}
                            </div>
                            <span className="text-[10px] font-mono text-foreground/50 mt-1">
                                {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                            </span>
                        </div>
                    ))}
                    <div ref={endOfMessagesRef} />
                </div>

                {/* Input Area */}
                <form onSubmit={handleSend} className="bg-white p-3 border-t-2 border-foreground flex gap-2">
                    <input 
                        type="text" 
                        value={inputText}
                        onChange={(e) => setInputText(e.target.value)}
                        placeholder="Type a message..." 
                        className="flex-1 bg-surface border-2 border-foreground px-3 py-2 text-base md:text-sm focus:outline-none focus:ring-2 focus:ring-primary font-medium"
                    />
                    <button type="submit" className="bg-foreground text-white px-4 py-2 hover:bg-gray-800 transition-colors flex items-center justify-center cursor-pointer">
                        <Send className="w-4 h-4" />
                    </button>
                </form>
            </div>
        </div>
    );
}
