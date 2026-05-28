import { useState } from "react";
import Sidebar from "./Sidebar";
import { Bell, Calendar, RefreshCw, ChevronDown, Search, X } from "lucide-react";

function TopBar() {
  const [searchOpen, setSearchOpen] = useState(false);

  return (
    <div className="h-14 flex items-center justify-between px-5 gap-3 flex-shrink-0 sticky top-0 z-40"
      style={{
        background: "rgba(248,247,255,.82)",
        backdropFilter: "blur(16px)",
        WebkitBackdropFilter: "blur(16px)",
        borderBottom: "1px solid rgba(108,92,231,.08)",
      }}>
      <div className="flex items-center gap-2">
        {searchOpen ? (
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-2 rounded-xl px-3 py-2 text-sm bg-white border"
              style={{ borderColor: "rgba(108,92,231,.2)", boxShadow: "0 2px 12px rgba(108,92,231,.1)" }}>
              <Search className="w-3.5 h-3.5 text-indigo-400" strokeWidth={2} />
              <input
                autoFocus
                placeholder="Buscar partidas, jogadores..."
                className="bg-transparent outline-none text-[13px] text-gray-700 placeholder-gray-400 w-48"
              />
            </div>
            <button onClick={() => setSearchOpen(false)}
              className="w-7 h-7 rounded-lg flex items-center justify-center hover:bg-red-50">
              <X className="w-3.5 h-3.5 text-gray-400" strokeWidth={2} />
            </button>
          </div>
        ) : (
          <button onClick={() => setSearchOpen(true)}
            className="flex items-center gap-2 px-3 py-1.5 rounded-xl text-[12px] font-medium text-gray-400 bg-white border hover:text-indigo-500 transition-colors"
            style={{ borderColor: "rgba(108,92,231,.1)" }}>
            <Search className="w-3.5 h-3.5" strokeWidth={2} />
            Buscar...
            <span className="ml-1 text-[10px] text-gray-300 font-mono">⌘K</span>
          </button>
        )}
      </div>

      <div className="flex items-center gap-2">
        {[
          { icon: Calendar, label: "Calendário" },
          { icon: RefreshCw, label: "Atualizar" },
        ].map(({ icon: Icon, label }) => (
          <button key={label} title={label}
            className="w-8 h-8 rounded-xl flex items-center justify-center bg-white border hover:border-indigo-200 transition-all group"
            style={{ borderColor: "rgba(108,92,231,.1)", boxShadow: "0 1px 4px rgba(0,0,0,.05)" }}>
            <Icon className="w-3.5 h-3.5 text-gray-400 group-hover:text-indigo-500 transition-colors" strokeWidth={1.8} />
          </button>
        ))}

        <div className="relative">
          <button title="Notificações"
            className="w-8 h-8 rounded-xl flex items-center justify-center bg-white border hover:border-indigo-200 transition-all group"
            style={{ borderColor: "rgba(108,92,231,.1)", boxShadow: "0 1px 4px rgba(0,0,0,.05)" }}>
            <Bell className="w-3.5 h-3.5 text-gray-400 group-hover:text-indigo-500 transition-colors" strokeWidth={1.8} />
          </button>
          <span className="absolute -top-0.5 -right-0.5 w-3.5 h-3.5 rounded-full text-[8px] font-bold text-white flex items-center justify-center"
            style={{ background: "linear-gradient(135deg, #7c3aed, #6C5CE7)" }}>
            3
          </span>
        </div>

        <div className="w-px h-5" style={{ background: "rgba(108,92,231,.12)" }} />

        <button className="flex items-center gap-2 h-8 pl-2 pr-2.5 rounded-xl bg-white border transition-all hover:border-indigo-200"
          style={{ borderColor: "rgba(108,92,231,.1)", boxShadow: "0 1px 4px rgba(0,0,0,.05)" }}>
          <div className="w-5 h-5 rounded-full overflow-hidden border" style={{ borderColor: "rgba(108,92,231,.2)" }}>
            <img src="https://api.dicebear.com/9.x/avataaars/svg?seed=AdminGZ&backgroundColor=6C5CE7"
              alt="Admin" className="w-full h-full object-cover bg-white" />
          </div>
          <span className="text-[12px] font-semibold text-gray-700">Admin</span>
          <ChevronDown className="w-3 h-3 text-gray-400" strokeWidth={2.5} />
        </button>
      </div>
    </div>
  );
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div style={{ minHeight: "100vh", background: "hsl(248 60% 97%)" }}>
      <Sidebar />
      <div style={{ marginLeft: 72, minHeight: "100vh", display: "flex", flexDirection: "column" }}>
        <TopBar />
        <div style={{ flex: 1, paddingTop: 8 }}>
          {children}
        </div>
      </div>
    </div>
  );
}
