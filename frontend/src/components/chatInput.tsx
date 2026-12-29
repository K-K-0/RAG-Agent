import { useState } from "react";
import { FaArrowUp } from "react-icons/fa";

interface Props {
  onSend: (question: string) => void;
  disabled?: boolean;
}

export default function ChatInput({ onSend, disabled }: Props) {
  const [question, setQuestion] = useState("");
  const blocked = disabled || !question.trim();

  const send = () => {
    if (blocked) return;
    onSend(question.trim());
    setQuestion("");
  };

  return (
    <div className="max-w-3xl mx-auto flex items-end gap-2 p-2 rounded-2xl bg-[#1e2128] border border-white/10 focus-within:border-[#7c9cff]">
      <textarea
        rows={Math.min(question.split("\n").length, 6)}
        value={question}
        onChange={e => setQuestion(e.target.value)}
        onKeyDown={e => {
          if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) {
            e.preventDefault();
            send();
          }
        }}
        aria-label="Your question"
        placeholder="Ask about courses, fees or deadlines"
        className="flex-1 resize-none bg-transparent px-3 py-2 outline-none placeholder-[#9aa3b2]"
      />
      <button
        onClick={send}
        disabled={blocked}
        aria-label="Send question"
        className="w-10 h-10 shrink-0 flex items-center justify-center rounded-xl bg-[#7c9cff] text-[#101216] disabled:opacity-30"
      >
        <FaArrowUp />
      </button>
    </div>
  );
}