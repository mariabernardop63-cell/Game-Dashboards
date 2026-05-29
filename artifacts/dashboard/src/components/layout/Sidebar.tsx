import { Link, useLocation } from "wouter";
import {
  LayoutDashboard,
  Gamepad2,
  Users,
  Coins,
  Trophy,
  Flag,
  Landmark,
  ShieldCheck,
  Settings,
  Zap,
} from "lucide-react";
import { cn } from "@/lib/utils";

const navItems = [
  { href: "/",            icon: LayoutDashboard, label: "Dashboard"   },
  { href: "/matches",     icon: Gamepad2,         label: "Partidas"    },
  { href: "/players",     icon: Users,            label: "Jogadores"   },
  { href: "/bets",        icon: Coins,            label: "Apostas"     },
  { href: "/ranking",     icon: Trophy,           label: "Ranking"     },
  { href: "/reports",     icon: Flag,             label: "Denúncias"   },
  { href: "/withdrawals", icon: Landmark,         label: "Saques"      },
  { href: "/antifraud",   icon: ShieldCheck,      label: "Anti-Fraude" },
];

function Tooltip({ label }: { label: string }) {
  return (
    <div className="pointer-events-none absolute left-[calc(100%+12px)] top-1/2 -translate-y-1/2
                    px-3 py-2 rounded-xl text-[12px] font-semibold whitespace-nowrap
                    opacity-0 -translate-x-3
                    group-hover:opacity-100 group-hover:translate-x-0
                    transition-all duration-200 z-[200]"
      style={{
        background: "rgba(15,12,34,.94)",
        border: "1px solid rgba(108,92,231,.28)",
        color: "#ede9fe",
        backdropFilter: "blur(16px)",
        boxShadow: "0 8px 32px rgba(0,0,0,.32), 0 0 0 0.5px rgba(108,92,231,.18), 0 0 20px rgba(108,92,231,.12)",
      }}>
      {label}
      {/* Arrow */}
      <span className="absolute top-1/2 right-full -translate-y-1/2"
        style={{
          borderTop: "5px solid transparent",
          borderBottom: "5px solid transparent",
          borderRight: "5px solid rgba(15,12,34,.94)",
          display: "block",
          width: 0, height: 0,
        }} />
    </div>
  );
}

export default function Sidebar() {
  const [location] = useLocation();

  return (
    <aside
      className="gz-sidebar w-[72px] h-screen fixed top-0 left-0 flex flex-col items-center py-5 z-50"
    >
      {/* ── Logo ── */}
      <div className="relative mb-8 flex-shrink-0 z-10">
        <div
          className="w-10 h-10 rounded-[14px] flex items-center justify-center relative overflow-hidden"
          style={{
            background: "rgba(255,255,255,.16)",
            border: "1px solid rgba(255,255,255,.3)",
            backdropFilter: "blur(10px)",
            boxShadow:
              "0 4px 20px rgba(0,0,0,.2), inset 0 1px 0 rgba(255,255,255,.3), inset 0 0 12px rgba(255,255,255,.08)",
          }}
        >
          <Zap
            className="relative z-10 text-white"
            style={{ width: 18, height: 18, strokeWidth: 2.4, fill: "rgba(255,255,255,.18)" }}
          />
          <div
            className="absolute inset-0 rounded-[14px]"
            style={{
              background:
                "radial-gradient(circle at 38% 30%, rgba(255,255,255,.32) 0%, transparent 58%)",
            }}
          />
        </div>
        {/* Glow ring */}
        <div
          className="absolute inset-0 rounded-[14px] animate-glow pointer-events-none"
          style={{
            boxShadow:
              "0 0 0 2px rgba(255,255,255,.14), 0 0 28px rgba(167,139,250,.5), 0 0 56px rgba(108,92,231,.2)",
          }}
        />
      </div>

      {/* ── Nav ── */}
      <nav className="flex-1 flex flex-col items-center gap-0.5 w-full px-2.5 overflow-y-auto z-10">
        {navItems.map((item, i) => {
          const isActive =
            location === item.href ||
            (item.href !== "/" && location.startsWith(item.href));

          return (
            <Link key={item.href} href={item.href} className="w-full">
              <div
                className={cn(
                  "gz-nav-item w-full h-11 rounded-[13px] flex items-center justify-center cursor-pointer group",
                  isActive ? "active" : ""
                )}
                style={{ animationDelay: `${i * 40}ms` }}
              >
                {/* Active indicator bar */}
                {isActive && (
                  <span
                    className="absolute left-0 top-1/2 -translate-y-1/2 w-[3px] h-[20px] rounded-r-full"
                    style={{
                      background: "rgba(255,255,255,.95)",
                      boxShadow: "0 0 10px rgba(255,255,255,.7), 0 0 20px rgba(255,255,255,.3)",
                    }}
                  />
                )}

                <item.icon
                  className="relative z-10 transition-all duration-200"
                  style={{
                    width: 17,
                    height: 17,
                    strokeWidth: isActive ? 2.3 : 1.7,
                    color: isActive ? "#ffffff" : "rgba(255,255,255,.45)",
                    filter: isActive
                      ? "drop-shadow(0 0 8px rgba(255,255,255,.55)) drop-shadow(0 0 16px rgba(255,255,255,.2))"
                      : "none",
                  }}
                />

                <Tooltip label={item.label} />
              </div>
            </Link>
          );
        })}
      </nav>

      {/* ── Bottom ── */}
      <div className="flex flex-col items-center gap-1.5 px-2.5 w-full flex-shrink-0 z-10">
        {/* Settings */}
        <Link href="/settings" className="w-full">
          <div
            className={cn(
              "gz-nav-item w-full h-10 rounded-[13px] flex items-center justify-center cursor-pointer group",
              location === "/settings" ? "active" : ""
            )}
          >
            {location === "/settings" && (
              <span
                className="absolute left-0 top-1/2 -translate-y-1/2 w-[3px] h-[18px] rounded-r-full"
                style={{
                  background: "rgba(255,255,255,.95)",
                  boxShadow: "0 0 10px rgba(255,255,255,.7)",
                }}
              />
            )}
            <Settings
              style={{
                width: 16,
                height: 16,
                strokeWidth: 1.7,
                color:
                  location === "/settings" ? "#ffffff" : "rgba(255,255,255,.38)",
              }}
            />
            <Tooltip label="Configurações" />
          </div>
        </Link>

        {/* Separator */}
        <div
          className="w-9 h-px my-0.5"
          style={{
            background:
              "linear-gradient(90deg, transparent, rgba(255,255,255,.18), transparent)",
          }}
        />

        {/* Avatar */}
        <div className="relative cursor-pointer group">
          <div
            className="w-8 h-8 rounded-full overflow-hidden"
            style={{
              border: "1.5px solid rgba(255,255,255,.32)",
              boxShadow:
                "0 2px 12px rgba(0,0,0,.22), inset 0 1px 0 rgba(255,255,255,.2)",
            }}
          >
            <img
              src="https://api.dicebear.com/9.x/avataaars/svg?seed=AdminGZ&backgroundColor=6C5CE7"
              alt="Admin"
              className="w-full h-full object-cover bg-white"
            />
          </div>
          {/* Online indicator */}
          <span
            className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full"
            style={{
              background: "#10b981",
              border: "2px solid rgba(79,54,220,.9)",
              boxShadow: "0 0 8px rgba(16,185,129,.55)",
            }}
          />
          <Tooltip label="Admin" />
        </div>
      </div>
    </aside>
  );
}
