import React, { useState, useEffect, useRef } from 'react';
import { cn } from '../lib/utils';

interface Message {
    sender: string;
    text: string;
    isMe: boolean;
    timestamp: number;
}

interface ChatRoomProps {
    username: string;
    room: string;
    messages: Message[];
    onSendMessage: (text: string) => void;
    onLeave: () => void;
}

export function ChatRoom({ username, room, messages, onSendMessage, onLeave }: ChatRoomProps) {
    const [input, setInput] = useState('');
    const messagesEndRef = useRef<HTMLDivElement>(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (input.trim()) {
            onSendMessage(input.trim());
            setInput('');
        }
    };

    return (
        <div className="flex flex-col items-center justify-center min-h-screen p-4">
            <div className="w-full max-w-[800px] h-[80vh] flex flex-col border-2 border-terminal-green bg-terminal-black shadow-glow relative">
                {/* Header */}
                <header className="flex items-center justify-between px-4 py-2 border-b border-terminal-green/50 bg-terminal-green/5">
                    <div className="flex items-center gap-4">
                        <span className="w-3 h-3 bg-terminal-green rounded-full animate-pulse shadow-glow"></span>
                        <h2 className="text-sm font-bold uppercase tracking-widest text-glow">
                            SECURE_CHANNEL: {room}
                        </h2>
                    </div>
                    <div className="flex items-center gap-4">
                        <span className="text-xs text-terminal-green-dim">ID: {username}</span>
                        <button
                            onClick={onLeave}
                            className="text-xs hover:bg-terminal-green hover:text-terminal-black px-2 py-1 transition-colors uppercase"
                        >
                            [Disconnect]
                        </button>
                    </div>
                </header>

                {/* Messages Area */}
                <div className="flex-1 overflow-y-auto p-4 space-y-2 font-mono text-sm scrollbar-thin scrollbar-thumb-terminal-green scrollbar-track-transparent">
                    {messages.map((msg, index) => (
                        <div
                            key={index}
                            className="group relative"
                        >
                            <div className="flex items-start gap-2">
                                <span className="text-terminal-green-dim shrink-0">
                                    {`> [${new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}]`}
                                </span>
                                <span className={cn(
                                    "font-bold shrink-0",
                                    msg.isMe ? "text-terminal-green" : "text-terminal-green-dim"
                                )}>
                                    {msg.sender}:
                                </span>
                                <span className={cn(
                                    "break-all transition-all duration-300 filter blur-[4px] group-hover:blur-0 cursor-default",
                                    msg.isMe ? "text-terminal-green" : "text-terminal-green/90"
                                )}>
                                    {msg.text}
                                </span>
                            </div>
                        </div>
                    ))}
                    <div ref={messagesEndRef} />
                </div>

                {/* Input Area */}
                <div className="p-4 border-t border-terminal-green/50 bg-terminal-black">
                    <form onSubmit={handleSubmit} className="flex items-center gap-2 font-mono">
                        <span className="text-terminal-green shrink-0">root@secure-chat:~$</span>
                        <input
                            type="text"
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            className="flex-1 bg-transparent border-none outline-none text-terminal-green placeholder-terminal-green-dim/30 focus:ring-0 p-0"
                            autoFocus
                            spellCheck={false}
                            autoComplete="off"
                        />
                        <span className="w-2 h-5 bg-terminal-green animate-blink"></span>
                    </form>
                </div>
            </div>
        </div>
    );
}
