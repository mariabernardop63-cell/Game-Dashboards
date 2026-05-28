import { Link, useLocation } from "wouter";
import {
  LayoutDashboard,
  Gamepad2,
  Users,
  Coins,
  Trophy,
  FlagTriangleRight,
  Landmark,
  ShieldAlert,
  Settings,
  Zap,
} from "lucide-react";
import { cn } from "@/lib/utils";

const navItems = [
  { href: "/",            icon: LayoutDashboard,  label: "Dashboard"  },
  { href: "/matches",     icon: Gamepad2,          label: "Partidas"   },
  { href: "/players",     icon: Users,             label: "Jogadores"  },
  { href: "/bets",        icon: Coins,             label: "Apostas"    },
  { href: "/ranking",     icon: Trophy,            label: "Ranking"    },
  { href: "/reports",     icon: FlagTriangleRight, label: "Denúncias"  },
  { href: "/withdrawals", icon: Landmark,          label: "Saques"     },
  { href: "/antifraud",   icon: ShieldAlert,       label: "Anti-Fraude"},
];

export default function Sidebar() {
  const [location] = useLocation();

  return (
    <aside className="gz-sidebar w-[72px] h-screen fixed top-0 left-0 flex flex-col items-center py-5 z-50">

      {/* ── Logo ── */}
      <div className="relative mb-7 flex-shrink-0">
        <div className="w-10 h-10 rounded-2xl flex items-center justify-center relative overflow-hidden"
          style={{
            background: "rgba(255,255,255,.15)",
            border: "1px solid rgba(255,255,255,.25)",
            backdropFilter: "blur(8px)",
            boxShadow: "0 4px 16px rgba(0,0,0,.15), inset 0 1px 0 rgba(255,255,255,.2)",
          }}>
          <Zap className="w-5 h-5 text-white relative z-10" strokeWidth={2.2} fill="rgba(255,255,255,.15)" />
          {/* inner glow */}
          <div className="absolute inset-0 rounded-2xl"
            style={{ background: "radial-gradient(circle at 40% 35%, rgba(255,255,255,.25) 0%, transparent 60%)" }} />
        </div>
        {/* outer glow ring */}
        <div className="absolute inset-0 rounded-2xl animate-glow pointer-events-none"
          style={{ boxShadow: "0 0 0 2px rgba(255,255,255,.12), 0 0 20px rgba(167,139,250,.4)" }} />
      </div>

      {/* ── Nav ── */}
      <nav className="flex-1 flex flex-col items-center gap-1 w-full px-2.5 overflow-y-auto">
        {navItems.map((item, i) => {
          const isActive =
            location === item.href ||
            (item.href !== "/" && location.startsWith(item.href));

          return (
            <Link key={item.href} href={item.href} className="w-full">
              <div
                title=""
                className={cn(
                  "gz-nav-item w-full h-11 rounded-xl flex items-center justify-center cursor-pointer group relative",
                  isActive ? "active" : ""
                )}
                style={{ animationDelay: `${i * 40}ms` }}
              >
                {/* Active bar */}
                {isActive && (
                  <span className="absolute left-0 top-1/2 -translate-y-1/2 w-[3px] h-[22px] rounded-r-full"
                    style={{ background: "rgba(255,255,255,.95)", boxShadow: "0 0 8px rgba(255,255,255,.6)" }} />
                )}

                <item.icon
                  className="relative z-10 transition-all duration-200"
                  style={{
                    width: 18, height: 18,
                    strokeWidth: isActive ? 2.2 : 1.6,
                    color: isActive ? "#ffffff" : "rgba(255,255,255,.5)",
                    filter: isActive ? "drop-shadow(0 0 6px rgba(255,255,255,.5))" : "none",
                  }}
                />

                {/* Tooltip */}
                <div className="pointer-events-none absolute left-[calc(100%+10px)] top-1/2 -translate-y-1/2
                                px-3 py-1.5 rounded-xl text-[12px] font-semibold whitespace-nowrap
                                opacity-0 -translate-x-2
                                group-hover:opacity-100 group-hover:translate-x-0
                                transition-all duration-200 z-50"
                  style={{
                    background: "rgba(17,14,38,.92)",
                    border: "1px solid rgba(108,92,231,.3)",
                    color: "#e9e7ff",
                    backdropFilter: "blur(12px)",
                    boxShadow: "0 4px 20px rgba(0,0,0,.25), 0 0 12px rgba(108,92,231,.2)",
                  }}>
                  {item.label}
                  <div className="absolute top-1/2 right-full -translate-y-1/2 w-0 h-0"
                    style={{
                      borderTop: "5px solid transparent",
                      borderBottom: "5px solid transparent",
                      borderRight: "5px solid rgba(17,14,38,.92)",
                    }} />
                </div>
              </div>
            </Link>
          );
        })}
      </nav>

      {/* ── Bottom ── */}
      <div className="flex flex-col items-center gap-2 px-2.5 w-full flex-shrink-0">
        {/* Settings */}
        <Link href="/settings" className="w-full">
          <div
            className={cn(
              "gz-nav-item w-full h-10 rounded-xl flex items-center justify-center cursor-pointer group relative",
              location === "/settings" ? "active" : ""
            )}
          >
            {location === "/settings" && (
              <span className="absolute left-0 top-1/2 -translate-y-1/2 w-[3px] h-[18px] rounded-r-full"
                style={{ background: "rgba(255,255,255,.95)", boxShadow: "0 0 8px rgba(255,255,255,.6)" }} />
            )}
            <Settings
              style={{
                width: 16, height: 16,
                strokeWidth: 1.6,
                color: location === "/settings" ? "#ffffff" : "rgba(255,255,255,.4)",
              }}
            />
            <div className="pointer-events-none absolute left-[calc(100%+10px)] top-1/2 -translate-y-1/2
                            px-3 py-1.5 rounded-xl text-[12px] font-semibold whitespace-nowrap
                            opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0
                            transition-all duration-200 z-50"
              style={{
                background: "rgba(17,14,38,.92)",
                border: "1px solid rgba(108,92,231,.3)",
                color: "#e9e7ff",
                backdropFilter: "blur(12px)",
              }}>
              Configurações
            </div>
          </div>
        </Link>

        {/* Divider */}
        <div className="w-8 h-px my-1" style={{ background: "rgba(255,255,255,.12)" }} />

        {/* Avatar */}
        <div className="relative cursor-pointer group">
          <div className="w-8 h-8 rounded-full overflow-hidden"
            style={{
              border: "2px solid rgba(255,255,255,.25)",
              boxShadow: "0 2px 12px rgba(0,0,0,.2)",
            }}>
            <img
              src="https://api.dicebear.com/9.x/avataaars/svg?seed=AdminGZ&backgroundColor=6C5CE7"
              alt="Admin"
              className="w-full h-full object-cover bg-white"
            />
          </div>
          {/* Online indicator */}
          <span className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full"
            style={{ background: "#10b981", border: "2px solid rgba(108,92,231,.8)", boxShadow: "0 0 6px rgba(16,185,129,.5)" }} />
        </div>
      </div>
    </aside>
  );
}
