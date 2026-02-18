"use client";

import { VideoPlayer } from "@/components/VideoPlayer";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Send, ArrowLeft, Hand } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

export default function LiveClassPage() {
    const [messages, setMessages] = useState([
        { user: "Teacher", text: "Welcome everyone! We will start in 2 minutes." },
        { user: "Sarah", text: "Good morning sir!" },
    ]);
    const [input, setInput] = useState("");

    const handleSend = (e: React.FormEvent) => {
        e.preventDefault();
        if (!input.trim()) return;
        setMessages([...messages, { user: "Me", text: input }]);
        setInput("");
    };

    return (
        <div className="flex h-screen flex-col bg-gray-50 dark:bg-gray-950 lg:flex-row">
            {/* Main Content Area */}
            <div className="flex flex-1 flex-col overflow-hidden">
                <header className="flex h-16 items-center justify-between border-b border-border bg-white px-4 dark:bg-gray-900">
                    <div className="flex items-center gap-4">
                        <Link href="/student">
                            <Button variant="ghost" size="icon">
                                <ArrowLeft className="h-5 w-5" />
                            </Button>
                        </Link>
                        <div>
                            <h1 className="text-sm font-bold text-gray-900 dark:text-white lg:text-lg">
                                Physics: Quantum Mechanics 101
                            </h1>
                            <p className="text-xs text-green-600 dark:text-green-400">● Connector is stable</p>
                        </div>
                    </div>
                    <Button variant="outline" className="text-red-600 hover:bg-red-50 hover:text-red-700 dark:hover:bg-red-900/20">
                        Leave Class
                    </Button>
                </header>

                <main className="flex-1 overflow-y-auto p-4 md:p-6 text-2xl items-center justify-center flex">
                    <div className="w-full max-w-4xl">
                        <VideoPlayer isLive={true} />

                        <div className="mt-6 flex flex-wrap gap-4">
                            <Button variant="outline" className="gap-2">
                                <Hand className="h-4 w-4" /> Raise Hand
                            </Button>
                        </div>
                    </div>
                </main>
            </div>

            {/* Sidebar / Chat */}
            <div className="flex h-1/3 w-full flex-col border-l border-border bg-white dark:bg-gray-900 lg:h-full lg:w-80">
                <div className="border-b border-border p-4">
                    <h2 className="font-semibold">Live Chat</h2>
                </div>

                <div className="flex-1 overflow-y-auto p-4 space-y-4">
                    {messages.map((msg, i) => (
                        <div key={i} className={`flex flex-col ${msg.user === 'Me' ? 'items-end' : 'items-start'}`}>
                            <span className="text-xs text-gray-400 mb-1">{msg.user}</span>
                            <div className={`p-2 rounded-lg text-sm max-w-[85%] ${msg.user === 'Me'
                                    ? 'bg-primary text-primary-foreground'
                                    : 'bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-white'
                                }`}>
                                {msg.text}
                            </div>
                        </div>
                    ))}
                </div>

                <div className="p-4 border-t border-border">
                    <form onSubmit={handleSend} className="flex gap-2">
                        <Input
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            placeholder="Type a question..."
                            className="flex-1"
                        />
                        <Button type="submit" size="icon">
                            <Send className="h-4 w-4" />
                        </Button>
                    </form>
                </div>
            </div>
        </div>
    );
}
