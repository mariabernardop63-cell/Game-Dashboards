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
  Settings 
} from "lucide-react";
import { cn } from "@/lib/utils";

const navItems = [
  { href: "/", icon: LayoutDashboard, label: "Dashboard" },
  { href: "/matches", icon: Gamepad2, label: "Matches" },
  { href: "/players", icon: Users, label: "Players" },
  { href: "/bets", icon: Coins, label: "Bets" },
  { href: "/ranking", icon: Trophy, label: "Ranking" },
  { href: "/reports", icon: FlagTriangleRight, label: "Reports" },
  { href: "/withdrawals", icon: Landmark, label: "Withdrawals" },
  { href: "/antifraud", icon: ShieldAlert, label: "Anti-Fraud" },
  { href: "/settings", icon: Settings, label: "Settings" },
];

export default function Sidebar() {
  const [location] = useLocation();

  return (
    <aside className="w-[72px] h-screen fixed top-0 left-0 bg-gradient-to-b from-indigo-700 via-indigo-800 to-purple-900 flex flex-col items-center py-6 shadow-2xl z-50">
      <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center mb-8 backdrop-blur-md border border-white/10">
        <Gamepad2 className="w-6 h-6 text-white" />
      </div>
      
      <nav className="flex-1 w-full flex flex-col items-center gap-4">
        {navItems.map((item) => {
          const isActive = location === item.href || (item.href !== "/" && location.startsWith(item.href));
          return (
            <Link key={item.href} href={item.href}>
              <div 
                className={cn(
                  "w-12 h-12 rounded-2xl flex items-center justify-center transition-all duration-300 ease-out relative cursor-pointer group",
                  isActive ? "bg-white text-indigo-700 shadow-lg shadow-indigo-900/50 scale-110" : "text-indigo-200 hover:bg-white/10 hover:text-white"
                )}
                title={item.label}
              >
                <item.icon className={cn("w-5 h-5", isActive ? "stroke-[2.5px]" : "stroke-2")} />
                
                {/* Tooltip on hover */}
                <div className="absolute left-full ml-4 px-3 py-1.5 bg-gray-900 text-white text-xs font-medium rounded-lg opacity-0 -translate-x-2 pointer-events-none group-hover:opacity-100 group-hover:translate-x-0 transition-all z-50 whitespace-nowrap">
                  {item.label}
                  <div className="absolute top-1/2 -left-1 -translate-y-1/2 w-2 h-2 bg-gray-900 rotate-45" />
                </div>
              </div>
            </Link>
          );
        })}
      </nav>
      
      <div className="mt-auto">
        <div className="w-10 h-10 rounded-full border-2 border-white/20 overflow-hidden relative shadow-lg">
          <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Admin" alt="Admin" className="w-full h-full object-cover" />
        </div>
      </div>
    </aside>
  );
}
