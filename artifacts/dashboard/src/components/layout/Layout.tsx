import Sidebar from "./Sidebar";
import { Bell, Calendar, RefreshCw, ChevronDown } from "lucide-react";

function TopBar() {
  return (
    <div className="h-14 flex items-center justify-end px-6 gap-3 flex-shrink-0">
      {/* Icon buttons */}
      {[
        { icon: Calendar, label: "Calendário" },
        { icon: Bell, label: "Notificações" },
        { icon: RefreshCw, label: "Atualizar" },
      ].map(({ icon: Icon, label }) => (
        <button
          key={label}
          title={label}
          className="w-9 h-9 rounded-xl bg-white/80 hover:bg-white border border-gray-200/60 flex items-center justify-center shadow-sm transition-all hover:shadow-md group"
        >
          <Icon className="w-4 h-4 text-gray-500 group-hover:text-indigo-600 transition-colors" strokeWidth={1.7} />
        </button>
      ))}

      {/* Avatar with dropdown */}
      <button className="flex items-center gap-2 h-9 px-2 rounded-xl bg-white/80 hover:bg-white border border-gray-200/60 shadow-sm transition-all hover:shadow-md">
        <div className="w-6 h-6 rounded-full overflow-hidden border border-gray-200">
          <img
            src="https://api.dicebear.com/7.x/avataaars/svg?seed=Admin"
            alt="Admin"
            className="w-full h-full object-cover bg-white"
          />
        </div>
        <ChevronDown className="w-3 h-3 text-gray-400" strokeWidth={2} />
      </button>
    </div>
  );
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen font-sans" style={{ background: "hsl(250 60% 97%)" }}>
      <Sidebar />
      <main className="pl-[72px] min-h-screen flex flex-col">
        <TopBar />
        <div className="flex-1 overflow-hidden">
          {children}
        </div>
      </main>
    </div>
  );
}
