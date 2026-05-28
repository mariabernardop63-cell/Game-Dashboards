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
} from "lucide-react";
import { cn } from "@/lib/utils";

const navItems = [
  { href: "/", icon: LayoutDashboard, label: "Dashboard" },
  { href: "/matches", icon: Gamepad2, label: "Partidas" },
  { href: "/players", icon: Users, label: "Jogadores" },
  { href: "/bets", icon: Coins, label: "Apostas" },
  { href: "/ranking", icon: Trophy, label: "Ranking" },
  { href: "/reports", icon: FlagTriangleRight, label: "Denúncias" },
  { href: "/withdrawals", icon: Landmark, label: "Saques" },
  { href: "/antifraud", icon: ShieldAlert, label: "Anti-Fraude" },
];

export default function Sidebar() {
  const [location] = useLocation();

  return (
    <aside className="w-[72px] h-screen fixed top-0 left-0 flex flex-col items-center py-5 z-50"
      style={{ background: "linear-gradient(180deg, #6C5CE7 0%, #5849c2 60%, #4a3db8 100%)" }}>

      {/* Logo */}
      <div className="mb-6 flex flex-col items-center gap-0.5">
        <div className="w-9 h-9 rounded-xl bg-white/20 backdrop-blur flex items-center justify-center border border-white/20 shadow-lg">
          <Gamepad2 className="w-5 h-5 text-white" strokeWidth={1.8} />
        </div>
      </div>

      {/* Nav items */}
      <nav className="flex-1 flex flex-col items-center gap-1 w-full px-2">
        {navItems.map((item) => {
          const isActive =
            location === item.href ||
            (item.href !== "/" && location.startsWith(item.href));
          return (
            <Link key={item.href} href={item.href} className="w-full">
              <div
                title={item.label}
                className={cn(
                  "relative w-full h-11 rounded-xl flex items-center justify-center cursor-pointer group transition-all duration-200",
                  isActive
                    ? "bg-white/[0.18] shadow-inner"
                    : "hover:bg-white/[0.10]"
                )}
              >
                {/* Active left indicator bar */}
                {isActive && (
                  <span className="absolute left-0 top-1/2 -translate-y-1/2 w-[3px] h-5 bg-white rounded-r-full" />
                )}
                <item.icon
                  className={cn(
                    "w-[18px] h-[18px] transition-all",
                    isActive ? "text-white" : "text-white/55"
                  )}
                  strokeWidth={isActive ? 2 : 1.6}
                />

                {/* Tooltip */}
                <div className="pointer-events-none absolute left-full ml-3 px-2.5 py-1.5 bg-gray-900/90 text-white text-[11px] font-medium rounded-lg opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all z-50 whitespace-nowrap backdrop-blur-sm">
                  {item.label}
                  <div className="absolute top-1/2 -left-1 -translate-y-1/2 w-2 h-2 bg-gray-900/90 rotate-45" />
                </div>
              </div>
            </Link>
          );
        })}
      </nav>

      {/* Settings at bottom */}
      <div className="flex flex-col items-center gap-3 px-2 w-full">
        <Link href="/settings" className="w-full">
          <div
            title="Configurações"
            className={cn(
              "w-full h-11 rounded-xl flex items-center justify-center cursor-pointer group transition-all duration-200",
              location === "/settings"
                ? "bg-white/[0.18]"
                : "hover:bg-white/[0.10]"
            )}
          >
            <Settings
              className={cn(
                "w-[18px] h-[18px]",
                location === "/settings" ? "text-white" : "text-white/55"
              )}
              strokeWidth={1.6}
            />
          </div>
        </Link>

        {/* Avatar */}
        <div className="w-8 h-8 rounded-full overflow-hidden border-2 border-white/30 shadow-md mt-1">
          <img
            src="https://api.dicebear.com/7.x/avataaars/svg?seed=Admin"
            alt="Admin"
            className="w-full h-full object-cover bg-white"
          />
        </div>
      </div>
    </aside>
  );
}
