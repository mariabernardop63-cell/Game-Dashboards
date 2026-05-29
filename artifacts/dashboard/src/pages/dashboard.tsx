import {
  useGetDashboardStats,
  useGetMatchesOverTime,
  useGetBetsOverTime,
  useGetGameBreakdown,
  useListMatches,
} from "@workspace/api-client-react";
import {
  AreaChart, Area,
  XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer,
} from "recharts";
import {
  Zap, Users, Coins, Landmark, TrendingUp, Flag,
  MoreHorizontal, ChevronLeft, ChevronRight,
  CheckCircle2, AlertTriangle,
  Gamepad2, Trophy, ArrowUpRight, ClipboardList,
} from "lucide-react";
import { useState } from "react";

/* ── Design tokens ── */
const V1 = "#6C5CE7";
const V2 = "#a78bfa";
const GRAD_DAMA = "areaGradDama";
const GRAD_LUDO = "areaGradLudo";

/* ─────────────────────────────────────
   ATOMS
───────────────────────────────────── */
function LiveDot() {
  return (
    <span className="relative inline-flex items-center justify-center w-2 h-2 flex-shrink-0">
      <span className="animate-pulse-ring absolute inset-0 rounded-full"
        style={{ background: "rgba(16,185,129,.35)" }} />
      <span className="animate-pulse-dot relative w-2 h-2 rounded-full"
        style={{ background: "#10b981", boxShadow: "0 0 8px rgba(16,185,129,.7)" }} />
    </span>
  );
}

function NeonBadge({
  children, variant = "live",
}: {
  children: React.ReactNode;
  variant?: "live" | "purple" | "warn" | "danger";
}) {
  const cls = {
    live:   "neon-live",
    purple: "neon-purple-badge",
    warn:   "neon-warning",
    danger: "neon-danger",
  }[variant];
  return <span className={`neon-badge ${cls}`}>{children}</span>;
}

function Avatar({ seed, size = 32 }: { seed: string; size?: number }) {
  const palette = ["6C5CE7", "7c3aed", "4f46e5", "0ea5e9", "10b981", "f59e0b", "ec4899"];
  const color = palette[seed.charCodeAt(0) % palette.length];
  return (
    <div className="rounded-full overflow-hidden flex-shrink-0"
      style={{
        width: size, height: size,
        border: "1.5px solid rgba(108,92,231,.2)",
        boxShadow: "0 2px 8px rgba(0,0,0,.1), inset 0 1px 0 rgba(255,255,255,.5)",
      }}>
      <img
        src={`https://api.dicebear.com/9.x/avataaars/svg?seed=${seed}&backgroundColor=${color}`}
        alt={seed}
        className="w-full h-full object-cover bg-white"
      />
    </div>
  );
}

/* ─────────────────────────────────────
   MACOS CIRCLES
───────────────────────────────────── */
function MacOSCircles({ delay = 0 }: { delay?: number }) {
  const dots = [
    { color: "#FF5F56", shadow: "rgba(255,95,86,.55)", title: "Fechar" },
    { color: "#FFBD2E", shadow: "rgba(255,189,46,.55)", title: "Minimizar" },
    { color: "#27C93F", shadow: "rgba(39,201,63,.55)",  title: "Maximizar" },
  ];
  return (
    <div className="flex items-center gap-1.5">
      {dots.map((d, i) => (
        <div
          key={i}
          className="gz-macos-circle"
          title={d.title}
          style={{
            background: d.color,
            boxShadow: `0 1px 4px ${d.shadow}, 0 0 0 0.5px rgba(0,0,0,.06)`,
            animationDelay: `${delay + i * 80}ms`,
          }}
        />
      ))}
    </div>
  );
}

/* ─────────────────────────────────────
   STAT CARD
───────────────────────────────────── */
function StatCard({
  label, value, icon: Icon, badge, badgeVariant = "live", actions, trend,
}: {
  label: string;
  value: number | string;
  icon: React.ElementType;
  badge?: string;
  badgeVariant?: "live" | "purple" | "warn" | "danger";
  actions?: string[];
  trend?: number;
}) {
  const [open, setOpen] = useState(false);

  return (
    <div className="gz-card p-5 animate-counter relative overflow-hidden gz-shine group cursor-default">
      {/* Corner glow on hover */}
      <div
        className="absolute top-0 right-0 w-24 h-24 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{
          background: "radial-gradient(circle at top right, rgba(108,92,231,.09) 0%, transparent 70%)",
        }}
      />

      {/* Header row */}
      <div className="flex items-center justify-between mb-3.5">
        <div
          className="w-9 h-9 rounded-xl flex items-center justify-center"
          style={{
            background: "linear-gradient(135deg, rgba(108,92,231,.1), rgba(108,92,231,.05))",
            border: "1px solid rgba(108,92,231,.12)",
            boxShadow: "inset 0 1px 0 rgba(255,255,255,.7)",
          }}
        >
          <Icon style={{ width: 16, height: 16, color: V1, strokeWidth: 1.9 }} />
        </div>

        <div className="relative">
          <button
            onClick={() => setOpen(o => !o)}
            className="w-7 h-7 rounded-xl flex items-center justify-center transition-all opacity-0 group-hover:opacity-100 hover:scale-110 active:scale-95"
            style={{ background: "rgba(108,92,231,.07)", border: "1px solid rgba(108,92,231,.1)" }}
          >
            <MoreHorizontal className="w-3.5 h-3.5 text-gray-400" strokeWidth={1.8} />
          </button>
          {open && (
            <div
              className="absolute right-0 top-9 z-30 py-1.5 min-w-[168px] animate-float-up"
              style={{
                background: "rgba(255,255,255,.96)",
                border: "1px solid rgba(108,92,231,.12)",
                borderRadius: 16,
                boxShadow: "0 8px 32px rgba(0,0,0,.1), 0 0 0 1px rgba(108,92,231,.05), 0 20px 48px rgba(108,92,231,.08)",
                backdropFilter: "blur(20px)",
              }}
            >
              {(actions ?? ["Ver detalhes", "Ver histórico", "Exportar"]).map(a => (
                <button
                  key={a}
                  onClick={() => setOpen(false)}
                  className="w-full text-left px-4 py-2.5 text-[12.5px] font-medium text-gray-600 hover:bg-indigo-50/60 hover:text-indigo-600 transition-colors first:rounded-t-xl last:rounded-b-xl"
                >
                  {a}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Value */}
      <div
        className="text-[30px] font-extrabold tracking-tight leading-none"
        style={{ color: "#1e1b4b", letterSpacing: "-0.03em" }}
      >
        {value}
      </div>
      <div className="text-[12px] font-medium mt-1.5" style={{ color: "#a5b4fc" }}>
        {label}
      </div>

      {(badge || trend !== undefined) && (
        <div className="flex items-center gap-2 mt-3">
          {badge && <NeonBadge variant={badgeVariant}>{badge}</NeonBadge>}
          {trend !== undefined && (
            <span
              className="flex items-center gap-0.5 text-[11px] font-bold"
              style={{ color: trend >= 0 ? "#059669" : "#dc2626" }}
            >
              <ArrowUpRight
                style={{
                  width: 12, height: 12, strokeWidth: 2.5,
                  transform: trend < 0 ? "rotate(90deg)" : undefined,
                }}
              />
              {Math.abs(trend)}%
            </span>
          )}
        </div>
      )}
    </div>
  );
}

/* ─────────────────────────────────────
   CHART TOOLTIP
───────────────────────────────────── */
function ChartTip({
  active, payload, label,
}: {
  active?: boolean;
  payload?: { name: string; value: number; color: string }[];
  label?: string;
}) {
  if (!active || !payload?.length) return null;
  return (
    <div
      className="px-3.5 py-2.5 animate-float-up"
      style={{
        background: "rgba(15,12,34,.93)",
        border: "1px solid rgba(108,92,231,.28)",
        borderRadius: 14,
        boxShadow: "0 8px 28px rgba(0,0,0,.28), 0 0 16px rgba(108,92,231,.16)",
        backdropFilter: "blur(16px)",
      }}
    >
      <div className="text-[10px] font-bold uppercase tracking-wider mb-2" style={{ color: "#a78bfa" }}>
        {label}
      </div>
      {payload.map(p => (
        <div key={p.name} className="flex items-center gap-2 text-[12px]">
          <span className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: p.color }} />
          <span style={{ color: "rgba(255,255,255,.55)" }} className="capitalize">{p.name}</span>
          <span className="font-bold text-white ml-auto pl-4">{p.value}</span>
        </div>
      ))}
    </div>
  );
}

/* ─────────────────────────────────────
   PENDING ACTION ITEM
───────────────────────────────────── */
function ActionItem({
  icon: Icon, title, sub, done,
}: {
  icon: React.ElementType;
  title: string;
  sub: string;
  done?: boolean;
}) {
  return (
    <div
      className="flex items-center gap-3 py-2.5 border-b last:border-0 cursor-pointer group rounded-xl px-2 -mx-2 transition-all duration-200 hover:bg-indigo-50/40 hover:translate-x-1"
      style={{ borderColor: "rgba(108,92,231,.07)" }}
    >
      <div
        className="w-8 h-8 rounded-[10px] flex items-center justify-center flex-shrink-0 transition-all group-hover:scale-105"
        style={{
          background: done ? "rgba(16,185,129,.08)" : "rgba(108,92,231,.08)",
          border: `1px solid ${done ? "rgba(16,185,129,.16)" : "rgba(108,92,231,.12)"}`,
          boxShadow: `inset 0 1px 0 rgba(255,255,255,.6)`,
        }}
      >
        <Icon
          style={{
            width: 13, height: 13,
            strokeWidth: 1.9,
            color: done ? "#059669" : V1,
          }}
        />
      </div>
      <div className="flex-1 min-w-0">
        <div
          className="text-[12.5px] font-semibold leading-snug truncate transition-colors group-hover:text-indigo-600"
          style={{
            color: done ? "#9ca3af" : "#1e1b4b",
            textDecoration: done ? "line-through" : undefined,
          }}
        >
          {title}
        </div>
        <div className="text-[11px] mt-0.5" style={{ color: done ? "#d4b8ff" : "#a5b4fc" }}>
          {sub}
        </div>
      </div>
      {done
        ? <CheckCircle2 style={{ width: 14, height: 14, color: "#059669", strokeWidth: 2, flexShrink: 0 }} />
        : <ArrowUpRight style={{ width: 12, height: 12, color: "#c4b5fd", strokeWidth: 2, flexShrink: 0, opacity: 0 }} className="group-hover:opacity-100 transition-opacity" />
      }
    </div>
  );
}

/* ─────────────────────────────────────
   MAIN DASHBOARD
───────────────────────────────────── */
export default function Dashboard() {
  const { data: stats, isLoading: sLoad } = useGetDashboardStats();
  const { data: mTime } = useGetMatchesOverTime();
  const { data: bTime } = useGetBetsOverTime();
  const { data: breakdown } = useGetGameBreakdown();
  const { data: live } = useListMatches({ status: "live" });

  const chartData = (mTime ?? []).map((p, i) => ({
    date: p.date.slice(5),
    dama: p.dama,
    ludo: p.ludo,
    betDama: bTime?.[i]?.dama ?? 0,
    betLudo: bTime?.[i]?.ludo ?? 0,
  }));

  return (
    <div className="flex gap-5 px-5 pb-8">

      {/* ═══════════ MAIN COLUMN ═══════════ */}
      <div className="flex-1 min-w-0 space-y-5">

        {/* ── Header ── */}
        <div
          className="animate-float-up"
          style={{
            background: "rgba(255,255,255,.68)",
            backdropFilter: "blur(20px) saturate(180%)",
            WebkitBackdropFilter: "blur(20px) saturate(180%)",
            borderRadius: 22,
            border: "1px solid rgba(255,255,255,.82)",
            borderTopColor: "rgba(255,255,255,.96)",
            boxShadow: "0 2px 4px rgba(0,0,0,.03), 0 8px 24px rgba(108,92,231,.07), inset 0 1px 0 rgba(255,255,255,.9)",
            padding: "18px 22px",
          }}
        >
          {/* macOS window circles */}
          <MacOSCircles delay={100} />

          {/* Greeting */}
          <div className="flex items-end justify-between mt-4">
            <div>
              <h1
                style={{
                  fontSize: 32,
                  fontWeight: 900,
                  letterSpacing: "-0.04em",
                  lineHeight: 1.1,
                  color: "#1e1b4b",
                }}
              >
                Bom dia,{" "}
                <span className="gz-gradient-text">Admin!</span>
              </h1>
              <p className="mt-1.5 text-[13.5px] font-medium" style={{ color: "#a5b4fc" }}>
                Aqui está o resumo da plataforma GameZone
              </p>
            </div>

            {/* Nav arrows */}
            <div className="flex items-center gap-1.5 mb-1">
              {[ChevronLeft, ChevronRight].map((Icon, i) => (
                <button
                  key={i}
                  className="w-8 h-8 rounded-xl flex items-center justify-center transition-all hover:-translate-y-0.5 hover:shadow-md active:scale-95"
                  style={{
                    background: "rgba(255,255,255,.9)",
                    border: "1px solid rgba(108,92,231,.1)",
                    boxShadow: "0 1px 4px rgba(0,0,0,.05), inset 0 1px 0 rgba(255,255,255,.9)",
                  }}
                >
                  <Icon className="w-3.5 h-3.5 text-gray-500" strokeWidth={2.2} />
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* ── 4 stat cards ── */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
          {sLoad
            ? Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="gz-card h-[130px] animate-pulse"
                style={{ animationDelay: `${i * 80}ms` }} />
            ))
            : (
              <>
                <StatCard label="Partidas ao Vivo"   value={stats?.liveMatches ?? 0}        icon={Zap}      badge="ao vivo"  badgeVariant="live"   trend={12} />
                <StatCard label="Jogadores Online"   value={stats?.onlinePlayers ?? 0}      icon={Users}    badge="ativos"  badgeVariant="purple" trend={8}  />
                <StatCard label="Apostas Ativas"     value={stats?.activeBets ?? 0}         icon={Coins}    badge="pendente" badgeVariant="warn"
                  actions={["Ver apostas ativas", "Cancelar todas", "Exportar"]} />
                <StatCard label="Saques Pendentes"   value={stats?.pendingWithdrawals ?? 0} icon={Landmark} badge={`${stats?.pendingWithdrawals ?? 0} aguard.`} badgeVariant="warn"
                  actions={["Aprovar todos", "Ver detalhes"]} />
              </>
            )
          }
        </div>

        {/* ── Secondary metrics ── */}
        <div className="grid grid-cols-2 gap-3.5">
          {/* Volume */}
          <div className="gz-card p-6 gz-shine group relative overflow-hidden">
            <div className="absolute inset-0 pointer-events-none"
              style={{ background: "radial-gradient(ellipse at 0% 0%, rgba(108,92,231,.06) 0%, transparent 60%)" }} />
            <div className="relative">
              <div className="flex items-start justify-between mb-3">
                <div
                  className="text-[10.5px] font-black uppercase tracking-[0.1em]"
                  style={{ color: "#c4b5fd" }}
                >
                  Volume de Apostas
                </div>
                <TrendingUp
                  style={{ width: 16, height: 16, color: V1, strokeWidth: 1.7, opacity: 0.3 }}
                  className="group-hover:opacity-70 transition-opacity mt-0.5"
                />
              </div>
              <div
                style={{ fontSize: 32, fontWeight: 900, letterSpacing: "-0.04em", lineHeight: 1, color: "#1e1b4b" }}
              >
                R${" "}
                <span>
                  {(stats?.totalBetVolume ?? 0).toLocaleString("pt-BR", { minimumFractionDigits: 2 })}
                </span>
              </div>
              <div className="flex items-center gap-2 mt-3.5">
                <NeonBadge variant="live">+12.4%</NeonBadge>
                <span className="text-[11px] font-medium" style={{ color: "#9ca3af" }}>vs semana anterior</span>
              </div>
            </div>
          </div>

          {/* Reports */}
          <div className="gz-card p-6 gz-shine group relative overflow-hidden">
            <div className="absolute inset-0 pointer-events-none"
              style={{ background: "radial-gradient(ellipse at 100% 0%, rgba(220,38,38,.04) 0%, transparent 60%)" }} />
            <div className="relative">
              <div className="flex items-start justify-between mb-3">
                <div
                  className="text-[10.5px] font-black uppercase tracking-[0.1em]"
                  style={{ color: "#c4b5fd" }}
                >
                  Denúncias Pendentes
                </div>
                <Flag
                  style={{ width: 16, height: 16, color: "#ef4444", strokeWidth: 1.7, opacity: 0.3 }}
                  className="group-hover:opacity-70 transition-opacity mt-0.5"
                />
              </div>
              <div
                style={{ fontSize: 32, fontWeight: 900, letterSpacing: "-0.04em", lineHeight: 1, color: "#1e1b4b" }}
              >
                {stats?.pendingReports ?? 0}
              </div>
              <div className="flex items-center gap-2 mt-3.5">
                <NeonBadge variant="danger">urgente</NeonBadge>
                <span className="text-[11px] font-medium" style={{ color: "#9ca3af" }}>aguardando revisão</span>
              </div>
            </div>
          </div>
        </div>

        {/* ── Area Chart ── */}
        <div className="gz-card p-5">
          <div className="flex items-center justify-between mb-5">
            <div>
              <div className="text-[15px] font-bold" style={{ color: "#1e1b4b" }}>Partidas por dia</div>
              <div className="text-[11.5px] font-medium mt-0.5" style={{ color: "#a5b4fc" }}>
                Últimos 7 dias · Dama vs Ludo
              </div>
            </div>
            <div className="flex items-center gap-4 text-[11px] font-bold" style={{ color: "#c4b5fd" }}>
              <span className="flex items-center gap-1.5">
                <span className="w-5 h-0.5 rounded-full" style={{ background: V1 }} />
                Dama
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-5 h-0.5 rounded-full" style={{ background: V2, opacity: .7 }} />
                Ludo
              </span>
            </div>
          </div>

          <ResponsiveContainer width="100%" height={170}>
            <AreaChart data={chartData} margin={{ top: 5, right: 4, bottom: 0, left: -22 }}>
              <defs>
                <linearGradient id={GRAD_DAMA} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%"   stopColor={V1} stopOpacity={0.28} />
                  <stop offset="100%" stopColor={V1} stopOpacity={0} />
                </linearGradient>
                <linearGradient id={GRAD_LUDO} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%"   stopColor={V2} stopOpacity={0.18} />
                  <stop offset="100%" stopColor={V2} stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(108,92,231,.06)" vertical={false} />
              <XAxis dataKey="date" tick={{ fontSize: 10, fill: "#c4b5fd", fontWeight: 700 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 10, fill: "#c4b5fd", fontWeight: 700 }} axisLine={false} tickLine={false} />
              <Tooltip content={<ChartTip />} cursor={{ stroke: "rgba(108,92,231,.12)", strokeWidth: 1 }} />
              <Area
                type="monotoneX" dataKey="dama" stroke={V1} strokeWidth={2.2}
                fill={`url(#${GRAD_DAMA})`}
                dot={{ r: 3.5, fill: V1, strokeWidth: 2, stroke: "#fff" }}
                activeDot={{ r: 5.5, fill: V1, strokeWidth: 2.5, stroke: "#fff", style: { filter: `drop-shadow(0 0 8px ${V1})` } }}
              />
              <Area
                type="monotoneX" dataKey="ludo" stroke={V2} strokeWidth={2.2}
                fill={`url(#${GRAD_LUDO})`}
                strokeDasharray="6 3"
                dot={{ r: 3.5, fill: V2, strokeWidth: 2, stroke: "#fff" }}
                activeDot={{ r: 5.5, fill: V2, strokeWidth: 2.5, stroke: "#fff" }}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* ── Live Matches ── */}
        <div className="gz-card overflow-hidden">
          {/* Header */}
          <div
            className="flex items-center justify-between px-5 py-4"
            style={{ borderBottom: "1px solid rgba(108,92,231,.07)" }}
          >
            <div className="flex items-center gap-2.5">
              <div
                className="w-7 h-7 rounded-xl flex items-center justify-center"
                style={{
                  background: `linear-gradient(135deg, ${V1}, #4f46e5)`,
                  boxShadow: "0 4px 12px rgba(108,92,231,.4)",
                }}
              >
                <Gamepad2 style={{ width: 13, height: 13, color: "white", strokeWidth: 2 }} />
              </div>
              <div>
                <div className="text-[14px] font-bold" style={{ color: "#1e1b4b" }}>Partidas Recentes</div>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <LiveDot />
              <NeonBadge variant="live">ao vivo</NeonBadge>
            </div>
          </div>

          {/* Rows */}
          {(live ?? []).length === 0 ? (
            <div className="px-5 py-12 text-center">
              <div
                className="w-12 h-12 rounded-2xl flex items-center justify-center mx-auto mb-3"
                style={{ background: "rgba(108,92,231,.06)", border: "1px solid rgba(108,92,231,.1)" }}
              >
                <Gamepad2 style={{ width: 22, height: 22, color: V1, strokeWidth: 1.4, opacity: .4 }} />
              </div>
              <div className="text-[13px] font-medium" style={{ color: "#a5b4fc" }}>
                Nenhuma partida ao vivo
              </div>
            </div>
          ) : (
            <div className="px-3 py-2">
              {(live ?? []).map((m, i) => (
                <div
                  key={m.id}
                  className="gz-tr flex items-center gap-4 px-3 py-3.5 cursor-pointer"
                  style={{
                    borderBottom: i < (live ?? []).length - 1
                      ? "1px solid rgba(108,92,231,.05)"
                      : "none",
                    animationDelay: `${i * 60}ms`,
                  }}
                >
                  {/* Game badge */}
                  <div
                    className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 text-[11px] font-black text-white"
                    style={{
                      background: m.game === "dama"
                        ? `linear-gradient(135deg, ${V1}, #4f46e5)`
                        : `linear-gradient(135deg, ${V2}, #8b5cf6)`,
                      boxShadow: `0 4px 14px ${m.game === "dama" ? "rgba(108,92,231,.38)" : "rgba(167,139,250,.38)"}`,
                      letterSpacing: "-0.02em",
                    }}
                  >
                    {m.game === "dama" ? "D" : "L"}
                  </div>

                  {/* Players */}
                  <div className="flex items-center gap-2 flex-1 min-w-0">
                    <Avatar seed={m.player1Name} size={26} />
                    <span
                      className="text-[13px] font-bold truncate"
                      style={{ color: "#1e1b4b" }}
                    >
                      {m.player1Name}
                    </span>
                    <span
                      className="text-[9px] font-black px-2 py-0.5 rounded-full flex-shrink-0"
                      style={{
                        background: "rgba(108,92,231,.08)",
                        color: V1,
                        border: "1px solid rgba(108,92,231,.12)",
                        letterSpacing: "0.05em",
                      }}
                    >
                      VS
                    </span>
                    <span
                      className="text-[13px] font-bold truncate"
                      style={{ color: "#1e1b4b" }}
                    >
                      {m.player2Name}
                    </span>
                    <Avatar seed={m.player2Name} size={26} />
                  </div>

                  {/* Bet amount */}
                  <div className="text-[13px] font-extrabold flex-shrink-0" style={{ color: V1 }}>
                    R$ {m.betAmount.toFixed(2)}
                  </div>

                  {/* Live */}
                  <div className="flex items-center gap-1.5 flex-shrink-0">
                    <LiveDot />
                    <span className="text-[11px] font-semibold" style={{ color: "#059669" }}>
                      Ao vivo
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* ═══════════ RIGHT PANEL ═══════════ */}
      <div className="w-64 flex-shrink-0 space-y-3.5">

        {/* Platform Status */}
        <div className="gz-card-float p-5 animate-float-up relative overflow-hidden" style={{ animationDelay: "80ms" }}>
          {/* BG glow */}
          <div className="absolute top-0 right-0 w-32 h-32 pointer-events-none"
            style={{ background: "radial-gradient(circle at top right, rgba(16,185,129,.07) 0%, transparent 65%)" }} />

          <div className="relative">
            <div className="flex items-center justify-between mb-1">
              <div className="text-[14px] font-bold" style={{ color: "#1e1b4b" }}>
                Status da Plataforma
              </div>
              <span
                className="w-2 h-2 rounded-full animate-pulse-dot"
                style={{ background: "#10b981", boxShadow: "0 0 8px rgba(16,185,129,.6)" }}
              />
            </div>
            <div className="text-[11.5px] font-bold mb-5" style={{ color: "#059669" }}>
              ● Operacional
            </div>

            {/* Capacity bar */}
            <div className="mb-5">
              <div className="flex justify-between text-[11px] font-semibold mb-2">
                <span style={{ color: "#a5b4fc" }}>Capacidade</span>
                <span style={{ color: V1, fontWeight: 800 }}>82%</span>
              </div>
              <div className="h-2 rounded-full overflow-hidden" style={{ background: "rgba(108,92,231,.08)" }}>
                <div
                  className="h-full rounded-full transition-all duration-1000"
                  style={{
                    width: "82%",
                    background: `linear-gradient(90deg, ${V1}, ${V2})`,
                    boxShadow: `0 0 10px rgba(108,92,231,.45)`,
                  }}
                />
              </div>
            </div>

            {/* Services */}
            <div className="space-y-2.5 mb-5">
              {["API", "Database", "WebSocket"].map(s => (
                <div key={s} className="flex items-center justify-between">
                  <span className="text-[12px] font-medium" style={{ color: "#a5b4fc" }}>{s}</span>
                  <span
                    className="flex items-center gap-1.5 text-[11px] font-bold"
                    style={{ color: "#059669" }}
                  >
                    <span className="w-1.5 h-1.5 rounded-full"
                      style={{ background: "#10b981", boxShadow: "0 0 5px rgba(16,185,129,.5)" }} />
                    Online
                  </span>
                </div>
              ))}
            </div>

            {/* CTA button */}
            <button
              className="gz-shine w-full py-2.5 rounded-xl text-[12px] font-bold text-white transition-all hover:-translate-y-0.5 hover:shadow-xl active:scale-95"
              style={{
                background: `linear-gradient(135deg, ${V1} 0%, #4f46e5 100%)`,
                boxShadow: "0 4px 18px rgba(108,92,231,.4), inset 0 1px 0 rgba(255,255,255,.2)",
              }}
            >
              Ver diagnóstico
            </button>
          </div>
        </div>

        {/* Game Breakdown */}
        <div className="gz-card-float p-5 animate-float-up relative" style={{ animationDelay: "160ms" }}>
          <div className="text-[14px] font-bold mb-4" style={{ color: "#1e1b4b" }}>Por Jogo</div>

          {breakdown ? (
            [
              { label: "Dama", matches: breakdown.damaMatches, vol: breakdown.damaBetVolume, color: V1 },
              { label: "Ludo", matches: breakdown.ludoMatches, vol: breakdown.ludoBetVolume, color: V2 },
            ].map(g => {
              const tot = breakdown.damaMatches + breakdown.ludoMatches;
              const pct = tot > 0 ? Math.round((g.matches / tot) * 100) : 50;
              return (
                <div key={g.label} className="mb-5 last:mb-0">
                  <div className="flex justify-between text-[12px] font-semibold mb-2">
                    <span style={{ color: "#374151" }}>{g.label}</span>
                    <span style={{ color: g.color, fontWeight: 800 }}>{g.matches} partidas</span>
                  </div>
                  <div className="h-2 rounded-full overflow-hidden" style={{ background: "rgba(108,92,231,.07)" }}>
                    <div
                      className="h-full rounded-full transition-all duration-1000"
                      style={{
                        width: `${pct}%`,
                        background: g.color,
                        boxShadow: `0 0 8px ${g.color}80`,
                      }}
                    />
                  </div>
                  <div className="text-[11px] font-medium mt-1.5" style={{ color: "#a5b4fc" }}>
                    R$ {g.vol.toFixed(2)} · {pct}%
                  </div>
                </div>
              );
            })
          ) : (
            <div className="space-y-4">
              <div className="h-14 rounded-xl animate-pulse" style={{ background: "rgba(108,92,231,.05)" }} />
              <div className="h-14 rounded-xl animate-pulse" style={{ background: "rgba(108,92,231,.05)" }} />
            </div>
          )}
        </div>

        {/* Pending Actions */}
        <div className="gz-card-float p-5 animate-float-up" style={{ animationDelay: "240ms" }}>
          <div className="text-[14px] font-bold mb-3.5" style={{ color: "#1e1b4b" }}>
            Ações Pendentes
          </div>
          <ActionItem icon={Landmark}      title="Aprovar saques"    sub={`${stats?.pendingWithdrawals ?? 0} saques aguardando`} />
          <ActionItem icon={Flag}          title="Revisar denúncias" sub={`${stats?.pendingReports ?? 0} denúncias novas`} />
          <ActionItem icon={AlertTriangle} title="Alertas de fraude" sub="2 alertas críticos ativos" />
          <ActionItem icon={ClipboardList} title="Relatório semanal" sub="Gerar relatório de apostas" done />
        </div>

        {/* Torneio card */}
        <div
          className="gz-card-float p-5 relative overflow-hidden gz-shine animate-float-up"
          style={{ animationDelay: "320ms" }}
        >
          {/* Gradient overlay */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background: `linear-gradient(145deg, rgba(108,92,231,.06) 0%, rgba(167,139,250,.04) 50%, transparent 100%)`,
            }}
          />

          <div className="relative flex items-start gap-3">
            <div
              className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 mt-0.5"
              style={{
                background: `linear-gradient(135deg, ${V1}, #4f46e5)`,
                boxShadow: "0 6px 16px rgba(108,92,231,.42), inset 0 1px 0 rgba(255,255,255,.2)",
              }}
            >
              <Trophy style={{ width: 15, height: 15, color: "white", strokeWidth: 1.9 }} />
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-[13.5px] font-bold" style={{ color: "#1e1b4b" }}>
                Torneio de Dama
              </div>
              <div className="text-[11px] font-medium mt-0.5" style={{ color: "#a5b4fc" }}>
                {new Date().toLocaleDateString("pt-BR")} · 20:00
              </div>
              <div className="text-[11.5px] mt-2 leading-relaxed" style={{ color: "#6b7280" }}>
                Torneio especial com premiação de{" "}
                <span className="font-bold" style={{ color: V1 }}>R$ 5.000</span>.
              </div>
              <div className="mt-2.5">
                <NeonBadge variant="purple">inscrições abertas</NeonBadge>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
