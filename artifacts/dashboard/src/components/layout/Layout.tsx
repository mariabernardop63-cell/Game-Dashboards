import { useState } from "react";
import Sidebar from "./Sidebar";
import { Bell, Search, X, Calendar, MessageSquare } from "lucide-react";

function TopBar() {
  const [searchOpen, setSearchOpen] = useState(false);

  const iconBtn = (
    children: React.ReactNode,
    badge?: number,
    title?: string
  ) => (
    <div className="relative" title={title}>
      <button
        className="w-9 h-9 rounded-2xl flex items-center justify-center transition-all hover:-translate-y-0.5 hover:shadow-md active:scale-95"
        style={{
          background: "#ffffff",
          boxShadow: "0 1px 3px rgba(0,0,0,.06), 0 2px 10px rgba(0,0,0,.06)",
        }}
      >
        {children}
      </button>
      {badge != null && badge > 0 && (
        <span
          className="absolute -top-1 -right-1 w-4 h-4 rounded-full text-[8px] font-black text-white flex items-center justify-center"
          style={{
            background: "#6C5CE7",
            border: "1.5px solid hsl(248 50% 97%)",
          }}
        >
          {badge}
        </span>
      )}
    </div>
  );

  return (
    <div
      className="gz-topbar h-[56px] flex items-center justify-between px-5 gap-3 flex-shrink-0 sticky top-0 z-40"
    >
      {/* Left — Search */}
      <div className="flex items-center gap-2">
        {searchOpen ? (
          <div className="flex items-center gap-2">
            <div
              className="flex items-center gap-2 px-3.5 py-2 rounded-2xl"
              style={{
                background: "#ffffff",
                border: "1.5px solid rgba(108,92,231,.2)",
                boxShadow: "0 2px 12px rgba(108,92,231,.1)",
              }}
            >
              <Search className="w-3.5 h-3.5 text-indigo-400" strokeWidth={2} />
              <input
                autoFocus
                placeholder="Buscar partidas, jogadores..."
                className="bg-transparent outline-none text-[13px] text-gray-700 placeholder-gray-400 w-52"
              />
            </div>
            <button
              onClick={() => setSearchOpen(false)}
              className="w-7 h-7 rounded-xl flex items-center justify-center hover:bg-red-50 transition-colors"
            >
              <X className="w-3.5 h-3.5 text-gray-400" strokeWidth={2} />
            </button>
          </div>
        ) : (
          <button
            onClick={() => setSearchOpen(true)}
            className="flex items-center gap-2 px-4 py-2 rounded-2xl text-[12.5px] font-medium transition-all hover:-translate-y-0.5 hover:shadow-md active:scale-95"
            style={{
              background: "#ffffff",
              color: "#9ca3af",
              boxShadow: "0 1px 3px rgba(0,0,0,.05), 0 2px 10px rgba(0,0,0,.06)",
            }}
          >
            <Search className="w-3.5 h-3.5" strokeWidth={2} />
            Buscar...
            <kbd
              className="ml-1 text-[10px] px-1.5 py-0.5 rounded-lg font-mono"
              style={{
                background: "rgba(108,92,231,.07)",
                color: "#a78bfa",
                border: "1px solid rgba(108,92,231,.1)",
              }}
            >
              ⌘K
            </kbd>
          </button>
        )}
      </div>

      {/* Right — icons + avatar */}
      <div className="flex items-center gap-2">
        {iconBtn(
          <Calendar className="w-4 h-4 text-gray-400" strokeWidth={1.8} />,
          undefined,
          "Calendário"
        )}
        {iconBtn(
          <Bell className="w-4 h-4 text-gray-400" strokeWidth={1.8} />,
          3,
          "Notificações"
        )}
        {iconBtn(
          <MessageSquare className="w-4 h-4 text-gray-400" strokeWidth={1.8} />,
          2,
          "Mensagens"
        )}

        {/* Separator */}
        <div className="w-px h-6 mx-0.5" style={{ background: "rgba(108,92,231,.1)" }} />

        {/* Admin pill */}
        <button
          className="flex items-center gap-2.5 h-9 pl-1.5 pr-3 rounded-2xl transition-all hover:-translate-y-0.5 hover:shadow-md active:scale-95"
          style={{
            background: "#ffffff",
            boxShadow: "0 1px 3px rgba(0,0,0,.06), 0 2px 10px rgba(0,0,0,.06)",
          }}
        >
          <div
            style={{
              width: 26,
              height: 26,
              borderRadius: "50%",
              overflow: "hidden",
              border: "1.5px solid rgba(108,92,231,.18)",
            }}
          >
            <img
              src="https://api.dicebear.com/9.x/avataaars/svg?seed=AdminGZ&backgroundColor=6C5CE7"
              alt="Admin"
              style={{ width: "100%", height: "100%", objectFit: "cover", background: "white" }}
            />
          </div>
          <div className="flex flex-col items-start leading-none">
            <span className="text-[12px] font-bold" style={{ color: "#1e1b4b" }}>Admin</span>
            <span className="text-[10px] font-medium mt-0.5" style={{ color: "#a78bfa" }}>Superadmin</span>
          </div>
          <span
            style={{
              width: 7,
              height: 7,
              borderRadius: "50%",
              background: "#10b981",
              flexShrink: 0,
              boxShadow: "0 0 5px rgba(16,185,129,.5)",
            }}
          />
        </button>
      </div>
    </div>
  );
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div style={{ minHeight: "100vh", background: "hsl(248 50% 97%)" }}>
      <Sidebar />
      {/* Margin accounts for: 66px sidebar + 12px left gap + 14px right gap from sidebar */}
      <div style={{ marginLeft: 92, minHeight: "100vh", display: "flex", flexDirection: "column" }}>
        <TopBar />
        <div style={{ flex: 1 }}>
          {children}
        </div>
      </div>
    </div>
  );
}
