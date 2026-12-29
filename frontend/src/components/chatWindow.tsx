import { useState, useRef, useEffect } from "react";
import { motion, MotionConfig } from "framer-motion";
import { FaBars, FaGraduationCap, FaCalendarAlt, FaMoneyBillWave, FaBook, FaLaptopCode } from "react-icons/fa";
import Sidebar from "./sidebar";
import ChatMessage from "./chatMessage";
import ChatInput from "./chatInput";
import { askQuestion } from "../api/rag";

interface Message {
  role: "user" | "assistant";
  content: string;
}

const SUGGESTIONS = [
  { text: "Explain BSc completion timeline", Icon: FaCalendarAlt },
  { text: "What is refund policy?", Icon: FaMoneyBillWave },
  { text: "Tell me about minors", Icon: FaBook },
  { text: "Explain Computer System Design", Icon: FaLaptopCode },
];

export default function ChatWindow() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [loading, setLoading] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);
  const chatId = useRef(0); // ignores replies that belong to a cleared chat

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  const clearChat = () => {
    chatId.current += 1;
    setMessages([]);
    setLoading(false);
    setMenuOpen(false);
  };

  const sendMessage = async (question: string) => {
    if (!question.trim() || loading) return;
    const id = chatId.current;
    setMessages(prev => [...prev, { role: "user", content: question }]);
    setLoading(true);

    let answer: string;
    try {
      answer = (await askQuestion(question)).answer;
    } catch {
      answer = "Couldn't get an answer. Check your connection and ask again.";
    }

    if (id !== chatId.current) return;
    setMessages(prev => [...prev, { role: "assistant", content: answer }]);
    setLoading(false);
  };

  return (
    <MotionConfig reducedMotion="user">
    <div className="h-dvh flex bg-[#15171c] text-[#e8eaf0] [color-scheme:dark]">
      <Sidebar clearChat={clearChat} open={menuOpen} onClose={() => setMenuOpen(false)} />

      <main className="flex-1 min-w-0 flex flex-col">
        <header className="md:hidden flex items-center gap-3 px-4 h-14 border-b border-white/10 bg-[#101216]">
          <button onClick={() => setMenuOpen(true)} aria-label="Open menu" className="p-2">
            <FaBars />
          </button>
          <span className="font-semibold">Campus Assistant</span>
        </header>

        <div className="flex-1 overflow-y-auto">
          <div className="max-w-3xl mx-auto min-h-full px-4 py-8 flex flex-col gap-7">
            {messages.length === 0 && (
              <div className="my-auto">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-center px-6 py-4"
                >
                  <motion.div
                    initial={{ scale: 0, rotate: -30 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ type: "spring", delay: 0.15 }}
                    className="w-20 h-20 mx-auto mb-5 flex items-center justify-center rounded-full bg-[#7c9cff]/15 text-[#7c9cff] text-4xl"
                  >
                    <FaGraduationCap />
                  </motion.div>
                  <h2 className="font-serif text-3xl md:text-4xl">Ask your college handbook</h2>
                  <p className="mt-3 text-[#9aa3b2]">Courses, deadlines, fees and rules, answered from your BS Programme.</p>
                </motion.div>

                <motion.div
                  initial="hidden"
                  animate="show"
                  variants={{ show: { transition: { staggerChildren: 0.08, delayChildren: 0.3 } } }}
                  className="mt-5 grid sm:grid-cols-2 gap-3"
                >
                  {SUGGESTIONS.map(({ text, Icon }) => (
                    <motion.button
                      key={text}
                      variants={{ hidden: { opacity: 0, y: 14 }, show: { opacity: 1, y: 0 } }}
                      whileHover={{ y: -4 }}
                      whileTap={{ scale: 0.97 }}
                      onClick={() => sendMessage(text)}
                      className="flex items-center gap-3 p-4 text-left rounded-2xl bg-[#1e2128] border border-white/10 hover:border-[#7c9cff]"
                    >
                      <span className="p-3 rounded-xl bg-[#7c9cff]/15 text-[#7c9cff]"><Icon /></span>
                      {text}
                    </motion.button>
                  ))}
                </motion.div>
              </div>
            )}

            {messages.map((msg, i) => (
              <ChatMessage key={i} role={msg.role} content={msg.content} />
            ))}

            {loading && (
              <div role="status" className="flex items-center gap-2 text-[#9aa3b2]">
                {[0, 1, 2].map(i => (
                  <motion.span
                    key={i}
                    animate={{ y: [0, -7, 0] }}
                    transition={{ repeat: Infinity, duration: 0.8, delay: i * 0.15 }}
                    className="w-2.5 h-2.5 rounded-full bg-[#7c9cff]"
                  />
                ))}
                <span className="ml-2">Checking the handbook…</span>
              </div>
            )}
            <div ref={bottomRef} />
          </div>
        </div>

        <div className="px-4 pb-4 pt-2">
          <ChatInput onSend={sendMessage} disabled={loading} />
        </div>
      </main>
    </div>
    </MotionConfig>
  );
}