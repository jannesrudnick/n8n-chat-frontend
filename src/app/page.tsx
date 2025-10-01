'use client';
import { useEffect, useState } from 'react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Loader2, SendIcon } from "lucide-react";
import { useMutation } from "@tanstack/react-query";
import { ensure } from "@/lib/utils";

export default function Home() {
  const [message, setMessage] = useState('');
  const [sessionId] = useState(crypto.randomUUID());
  const [conversation, setConversation] = useState<{ role: string, content: string }[]>([]);
  const [isComposing, setIsComposing] = useState(false);
  const [containerRef, setContainerRef] = useState<HTMLDivElement | null>(null);

  const { mutateAsync: sendMessage, isPending } = useMutation({
    mutationFn: async (message: string) => {
      const response = await fetch(ensure(process.env.NEXT_PUBLIC_N8N_CHAT_ENDPOINT), {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          action: "sendMessage",
          chatInput: message,
          sessionId,
        }),
      });
      const data = await response.json();
      return data.output;
    }
  })

  useEffect(() => {
    if (!containerRef) return;
    containerRef.scrollTo({ top: containerRef.scrollHeight, behavior: 'smooth' });
  }, [conversation, containerRef]);

  async function handleSend(text: string) {
    const trimmed = text.trim();
    if (!trimmed) return;
    setMessage('');
    // show user message immediately
    setConversation(prev => [...prev, { role: 'user', content: trimmed }]);
    try {
      const response = await sendMessage(trimmed);
      setConversation(prev => [...prev, { role: 'assistant', content: response }]);
    } catch (err) {
      setConversation(prev => [...prev, { role: 'assistant', content: 'Sorry, something went wrong.' }]);
    }
  }

  return (
    <div className="h-[100svh] flex flex-col">
      <header className="border-b">
        <div className="container mx-auto px-4 h-14 flex items-center justify-between">
          <div className="font-semibold">Chat</div>
        </div>
      </header>
      <main className="flex-1">
        <div className="container mx-auto h-full px-4">
          <div ref={setContainerRef} className="h-[calc(100svh-14rem)] md:h-[calc(100svh-12rem)] overflow-y-auto py-6 space-y-4">
            {conversation.length === 0 && (
              <div className="text-center text-sm text-muted-foreground">Send a message to get started.</div>
            )}
            {conversation.map((item, index) => {
              const isUser = item.role === 'user';
              return (
                <div key={index} className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[80%] rounded-2xl px-4 py-2 text-sm shadow-sm whitespace-pre-wrap ${isUser ? 'bg-primary text-primary-foreground rounded-br-md' : 'bg-muted rounded-bl-md'}`}>
                    {item.content}
                  </div>
                </div>
              );
            })}
            {isPending && (
              <div className="flex justify-start">
                <div className="max-w-[80%] rounded-2xl px-4 py-2 text-sm shadow-sm bg-muted rounded-bl-md">
                  <div className="flex items-center gap-1">
                    <span className="sr-only">Assistant is typing…</span>
                    <span className="w-2 h-2 rounded-full bg-foreground/60 animate-bounce" style={{ animationDelay: '0ms' }} />
                    <span className="w-2 h-2 rounded-full bg-foreground/60 animate-bounce" style={{ animationDelay: '150ms' }} />
                    <span className="w-2 h-2 rounded-full bg-foreground/60 animate-bounce" style={{ animationDelay: '300ms' }} />
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </main>
      <footer className="border-t">
        <div className="container mx-auto px-4 py-4">
          <div className="flex gap-2">
            <Input
              placeholder="Type a message..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onCompositionStart={() => setIsComposing(true)}
              onCompositionEnd={() => setIsComposing(false)}
              onKeyDown={async (e) => {
                if (e.key === 'Enter' && !e.shiftKey && !isComposing && message.trim()) {
                  e.preventDefault();
                  const text = message;
                  handleSend(text);
                }
              }}
            />
            <Button
              disabled={isPending || !message.trim()}
              onClick={async () => {
                handleSend(message);
              }}
            >
              {isPending ? <Loader2 className="w-4 h-4 mr-1 animate-spin" /> : <SendIcon className="w-4 h-4 mr-1" />} Send
            </Button>
          </div>
          <p className="text-xs text-muted-foreground mt-2">Press Enter to send • Shift+Enter for newline</p>
        </div>
      </footer>
    </div>
  );
}
