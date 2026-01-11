type ChatMessagesProps= {
    role: "user" | "AI";
    content: string;
}

export default function ChatMessage({role, content}: ChatMessagesProps){
    const isUser = role === "user"
    return(
        <div className={`flex mb-4 ${isUser ? "justify-end" : "justify-start"}`}>
            <div className={`max-w-[80%] rounded-lg px-4 py-5 text-sm ${isUser ? "bg-indigo-600 text-white" : "bg-zinc-800 text-zinc-100"}`}>
                {content}
            </div>
        </div>
    )
}