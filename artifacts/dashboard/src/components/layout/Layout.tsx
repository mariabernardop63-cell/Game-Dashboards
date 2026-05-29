import { useState } from "react";
import Sidebar from "./Sidebar";
import { Bell, Search, X, SlidersHorizontal } from "lucide-react";

function TopBar() {
  const [searchOpen, setSearchOpen] = useState(false);

  return (
    <div
      className="gz-topbar h-[54px] flex items-center justify-between px-5 gap-3 flex-shrink-0 sticky top-0 z-40"
    >
      {/* Left: search */}
      <div className="flex items-center gap-2">
        {searchOpen ? (
          <div className="flex items-center gap-2">
            <div
              className="flex items-center gap-2 rounded-2xl px-3 py-2 text-sm"
              style={{
                background: "rgba(255,255,255,.88)",
                border: "1px solid rgba(108,92,231,.18)",
                boxShadow: "0 2px 16px rgba(108,92,231,.1), inset 0 1px 0 rgba(255,255,255,.9)",
                backdropFilter: "blur(16px)",
              }}
            >
              <Search className="w-3.5 h-3.5 text-indigo-400" strokeWidth={2} />
              <input
                autoFocus
                placeholder="Buscar partidas, jogadores..."
                className="bg-transparent outline-none text-[13px] text-gray-700 placeholder-gray-400 w-52"
              />
              <span className="text-[10px] font-mono text-gray-300">ESC</span>
            </div>
            <button
              onClick={() => setSearchOpen(false)}
              className="w-7 h-7 rounded-xl flex items-center justify-center transition-all hover:bg-red-50"
            >
              <X className="w-3.5 h-3.5 text-gray-400" strokeWidth={2} />
            </button>
          </div>
        ) : (
          <button
            onClick={() => setSearchOpen(true)}
            className="flex items-center gap-2 px-3.5 py-2 rounded-2xl text-[12.5px] font-medium text-gray-400 transition-all hover:text-indigo-500 hover:border-indigo-200 active:scale-95"
            style={{
              background: "rgba(255,255,255,.8)",
              border: "1px solid rgba(255,255,255,.9)",
              boxShadow: "0 1px 4px rgba(0,0,0,.04), inset 0 1px 0 rgba(255,255,255,.9)",
              backdropFilter: "blur(12px)",
            }}
          >
            <Search className="w-3.5 h-3.5" strokeWidth={2} />
            Buscar...
            <kbd
              className="ml-1.5 text-[10px] font-mono px-1.5 py-0.5 rounded-md"
              style={{ background: "rgba(108,92,231,.07)", color: "#a78bfa", border: "1px solid rgba(108,92,231,.12)" }}
            >
              ⌘K
            </kbd>
          </button>
        )}
      </div>

      {/* Right: actions */}
      <div className="flex items-center gap-1.5">
        {/* Filter icon */}
        <button
          title="Filtros"
          className="w-8 h-8 rounded-xl flex items-center justify-center transition-all hover:border-indigo-200 active:scale-95 group"
          style={{
            background: "rgba(255,255,255,.8)",
            border: "1px solid rgba(255,255,255,.9)",
            boxShadow: "0 1px 4px rgba(0,0,0,.04), inset 0 1px 0 rgba(255,255,255,.9)",
          }}
        >
          <SlidersHorizontal className="w-3.5 h-3.5 text-gray-400 group-hover:text-indigo-500 transition-colors" strokeWidth={1.8} />
        </button>

        {/* Notifications */}
        <div className="relative">
          <button
            title="Notificações"
            className="w-8 h-8 rounded-xl flex items-center justify-center transition-all hover:border-indigo-200 active:scale-95 group"
            style={{
              background: "rgba(255,255,255,.8)",
              border: "1px solid rgba(255,255,255,.9)",
              boxShadow: "0 1px 4px rgba(0,0,0,.04), inset 0 1px 0 rgba(255,255,255,.9)",
            }}
          >
            <Bell className="w-3.5 h-3.5 text-gray-400 group-hover:text-indigo-500 transition-colors" strokeWidth={1.8} />
          </button>
          <span
            className="absolute -top-1 -right-1 w-4 h-4 rounded-full text-[8px] font-bold text-white flex items-center justify-center"
            style={{
              background: "linear-gradient(135deg, #7c3aed, #6C5CE7)",
              boxShadow: "0 2px 6px rgba(108,92,231,.5)",
              border: "1.5px solid rgba(248,247,255,.8)",
            }}
          >
            3
          </span>
        </div>

        {/* Separator */}
        <div className="w-px h-5 mx-1" style={{ background: "rgba(108,92,231,.1)" }} />

        {/* Admin pill */}
        <button
          className="flex items-center gap-2.5 h-9 pl-2 pr-3.5 rounded-2xl transition-all hover:shadow-lg active:scale-95"
          style={{
            background: "rgba(255,255,255,.82)",
            border: "1px solid rgba(255,255,255,.92)",
            boxShadow: "0 2px 10px rgba(0,0,0,.05), inset 0 1px 0 rgba(255,255,255,.95)",
            backdropFilter: "blur(16px)",
          }}
        >
          {/* Avatar */}
          <div
            className="w-6 h-6 rounded-full overflow-hidden flex-shrink-0"
            style={{
              border: "1.5px solid rgba(108,92,231,.2)",
              boxShadow: "0 0 0 1px rgba(255,255,255,.6)",
            }}
          >
            <img
              src="https://api.dicebear.com/9.x/avataaars/svg?seed=AdminGZ&backgroundColor=6C5CE7"
              alt="Admin"
              className="w-full h-full object-cover bg-white"
            />
          </div>
          <div className="flex flex-col items-start leading-none">
            <span className="text-[12px] font-bold text-gray-800">Admin</span>
            <span className="text-[10px] font-medium" style={{ color: "#a78bfa" }}>Superadmin</span>
          </div>
          {/* Online dot */}
          <span
            className="w-2 h-2 rounded-full flex-shrink-0"
            style={{ background: "#10b981", boxShadow: "0 0 6px rgba(16,185,129,.5)" }}
          />
        </button>
      </div>
    </div>
  );
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div style={{ minHeight: "100vh", background: "hsl(248 55% 97%)" }}>
      <Sidebar />
      <div style={{ marginLeft: 72, minHeight: "100vh", display: "flex", flexDirection: "column" }}>
        <TopBar />
        <div style={{ flex: 1, paddingTop: 4 }}>
          {children}
        </div>
      </div>
    </div>
  );
}
