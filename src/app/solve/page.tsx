"use client";
import ChatMessage from "@/components/chatMessages";
import Header from "@/components/header";
import Loader from "@/components/loader";
import { useEffect, useRef, useState } from "react";

type Message= {
  role: "user" | "assistant";
  content: string;
}

export default function SolvePage() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({behavior: "smooth"})
  }, [messages, isLoading]);

  const handlesend = async () => {
    if(!input.trim()) return;
    const userMessage = {role: "user", content: input};

    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setIsLoading(true);

    try {
      const res = await fetch("/api/solve", {
        method: "POST",
        headers:{"content-type":"application/json"},
        body: JSON.stringify({
          messages: [...messages, userMessage],
        }),
      });

      if(!res.ok) throw new Error("API Error");

      const data = await res.json();
      setMessages((prev) => [...prev, {role: "assistant", content: data.reply}]);
    } catch (err) {
      setMessages((prev) => [...prev, {role: "assistant", content: "Sorry, something went wrong. Please try again."}]);
    } finally{
      setIsLoading(false);
    }
  };
  

  return (
   <>
      <Header />
      <main className="mx-auto flex h-[calc(100vh-64px)] max-w-4xl flex-col p-4">
        <div className=" flex-1 overflow-y-auto rounded-lg border border-zinc-800 p-4">
          {messages.length === 0 && (<p className="text-center text-zinc-500">
            Ask your first question 👇
          </p>)}
          {messages.map((msg, index) => (
            <ChatMessage key={index} role={msg.role === "user" ? "user" : "AI"} content={msg.content} />
          ))}
          {isLoading && <Loader />}
          <div ref={bottomRef} />
        </div>
        <div className="mt-4 flex gap-2">
          <textarea value={input} onChange={(e) => setInput(e.target.value)} placeholder="Type your question here..." rows={2} className="flex-1 resize-none rounded-lg bg-zinc-900 p-3 outline-none focus:ring-2 focus:ring-indigo-600" />
          <button onClick={handlesend} disabled={isLoading}  className="rounded-lg bg-indigo-600 px-5 font-semibold hover:bg-indigo-500 disabled:opacity-50">
          Send
        </button>
        </div>
      </main>
   </>
  );
}
