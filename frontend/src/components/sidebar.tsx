import { FaPlus, FaHistory, FaDatabase, FaCog, FaFilePdf, FaGraduationCap } from "react-icons/fa";


interface Props {
  clearChat: () => void;
  open: boolean;
  onClose: () => void;
}

const NAV = [
  { label: "History", Icon: FaHistory },
  { label: "Documents", Icon: FaFilePdf, FaGraduationCap },
  { label: "Knowledge base", Icon: FaDatabase },
  { label: "Settings", Icon: FaCog },
];

export default function Sidebar({ clearChat, open, onClose }: Props) {
  return (
    <>
      {open && <div onClick={onClose} className="fixed inset-0 z-10 bg-black/60 md:hidden" />}
      <aside
        className={`fixed md:static inset-y-0 left-0 z-20 w-64 flex flex-col p-3 transition-transform duration-300 motion-reduce:transition-none md:visible md:translate-x-0 bg-[#101216] border-r border-white/10 ${open ? "visible translate-x-0" : "invisible -translate-x-full"}`}
      >
        <h1 className="flex items-center gap-3 px-3 py-3 font-serif text-lg">
          <FaGraduationCap className="text-2xl text-[#7c9cff]" /> Campus Assistant
        </h1>
        <button
          onClick={clearChat}
          className="mt-2 flex items-center gap-3 px-3 py-2.5 rounded-lg bg-[#7c9cff] text-[#101216] font-semibold hover:brightness-110"
        >
          <FaPlus /> New chat
        </button>

        <nav className="mt-4 space-y-1">
          {NAV.map(({ label, Icon }) => (
            <button
              key={label}
              disabled
              title="Coming soon"
              className="w-full flex items-center gap-3 px-3 py-2 text-sm text-slate-300 opacity-60 cursor-not-allowed"
            >
              <Icon /> {label}
            </button>
          ))}
        </nav>

        <div className="mt-auto px-3 py-3 border-t border-white/10 text-sm">
          <p className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400" /> Handbook indexed
          </p>
          <p className="mt-1 text-xs text-slate-300">Hybrid search active</p>
        </div>
      </aside>
    </>
  );
}