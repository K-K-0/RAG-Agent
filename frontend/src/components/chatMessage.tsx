import { useState } from "react";
import { motion } from "framer-motion";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { FaRegCopy, FaCheck } from "react-icons/fa";

interface Props {
  role: "user" | "assistant";
  content: string;
}

export default function ChatMessage({ role, content }: Props) {
  const [copied, setCopied] = useState(false);

  if (role === "user") {
    return (
      <motion.div
        initial={{ opacity: 0, x: 30 }}
        animate={{ opacity: 1, x: 0 }}
        className="self-end max-w-[85%] px-5 py-3 rounded-2xl rounded-br-sm bg-[#2a3147] whitespace-pre-wrap break-words"
      >
        {content}
      </motion.div>
    );
  }

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(content);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      className="min-w-0 rounded-2xl bg-[#1e2128] border border-white/10 p-5 leading-7 break-words"
    >
      <div className="space-y-3 [&_h1]:text-2xl [&_h2]:text-xl [&_h3]:text-lg [&_:is(h1,h2,h3)]:font-serif [&_ul]:list-disc [&_ol]:list-decimal [&_:is(ul,ol)]:pl-5 [&_strong]:text-white [&_a]:underline [&_pre]:overflow-x-auto [&_pre]:bg-black/30 [&_pre]:p-3 [&_pre]:rounded-lg [&_:is(th,td)]:border [&_:is(th,td)]:border-white/15 [&_:is(th,td)]:px-3 [&_:is(th,td)]:py-1">
        <ReactMarkdown
          remarkPlugins={[remarkGfm]}
          components={{
            table: ({ children }) => (
              <div className="overflow-x-auto"><table>{children}</table></div>
            ),
          }}
        >
          {content}
        </ReactMarkdown>
      </div>
      <button onClick={copy} className="mt-2 flex items-center gap-2 text-xs text-[#9aa3b2] hover:text-white">
        {copied ? <FaCheck /> : <FaRegCopy />} {copied ? "Copied" : "Copy"}
      </button>
    </motion.div>
  );
}