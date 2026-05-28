import {
  useGetDashboardStats,
  useGetMatchesOverTime,
  useGetBetsOverTime,
  useGetGameBreakdown,
  useListMatches,
} from "@workspace/api-client-react";
import {
  AreaChart, Area, LineChart, Line,
  XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer,
} from "recharts";
import {
  Zap, Users, Coins, Landmark, TrendingUp, Flag,
  MoreHorizontal, ChevronLeft, ChevronRight,
  CheckCircle2, Clock, ClipboardList, AlertTriangle,
  Gamepad2, Trophy, ArrowUpRight,
} from "lucide-react";
import { useState } from "react";

/* ──────────────────────────────────────────
   ATOMS
────────────────────────────────────────── */

function LiveDot() {
  return (
    <span className="relative inline-flex items-center justify-center w-2 h-2 flex-shrink-0">
      <span className="animate-pulse-ring absolute inset-0 rounded-full"
        style={{ background: "rgba(16,185,129,.4)", border: "none" }} />
      <span className="animate-pulse-dot relative w-2 h-2 rounded-full"
        style={{ background: "#10b981", boxShadow: "0 0 6px rgba(16,185,129,.6)" }} />
    </span>
  );
}

function NeonBadge({ children, variant = "live" }: { children: React.ReactNode; variant?: "live" | "purple" | "warn" | "danger" }) {
  const cls = { live: "neon-live", purple: "neon-purple-badge", warn: "neon-warning", danger: "neon-danger" }[variant];
  return <span className={`neon-badge ${cls}`}>{children}</span>;
}

function Avatar({ seed, size = 32 }: { seed: string; size?: number }) {
  const colors = ["6C5CE7", "7c3aed", "4f46e5", "0ea5e9", "10b981", "f59e0b", "ec4899"];
  const color = colors[seed.charCodeAt(0) % colors.length];
  return (
    <div className="rounded-full overflow-hidden flex-shrink-0"
      style={{
        width: size, height: size,
        border: "1.5px solid rgba(108,92,231,.2)",
        boxShadow: "0 2px 8px rgba(0,0,0,.1)",
      }}>
      <img
        src={`https://api.dicebear.com/9.x/avataaars/svg?seed=${seed}&backgroundColor=${color}`}
        alt={seed}
        className="w-full h-full object-cover bg-white"
      />
    </div>
  );
}

/* ──────────────────────────────────────────
   STAT CARD (Dappr-style premium)
────────────────────────────────────────── */
function StatCard({
  label, value, icon: Icon, badge, badgeVariant = "live",
  actions, trend,
}: {
  label: string; value: number | string;
  icon: React.ElementType;
  badge?: string; badgeVariant?: "live" | "purple" | "warn" | "danger";
  actions?: string[]; trend?: number;
}) {
  const [open, setOpen] = useState(false);

  return (
    <div className="gz-card p-5 animate-counter relative overflow-hidden gz-shine group cursor-default">
      {/* subtle top-right gradient glow */}
      <div className="absolute top-0 right-0 w-20 h-20 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{ background: "radial-gradient(circle at top right, rgba(108,92,231,.07) 0%, transparent 70%)" }} />

      <div className="flex items-center justify-between mb-3">
        <div className="w-8 h-8 rounded-xl flex items-center justify-center"
          style={{ background: "rgba(108,92,231,.07)", border: "1px solid rgba(108,92,231,.1)" }}>
          <Icon className="w-4 h-4" style={{ color: "#6C5CE7", strokeWidth: 1.8 }} />
        </div>
        <div className="relative">
          <button
            onClick={() => setOpen(o => !o)}
            className="w-6 h-6 rounded-lg flex items-center justify-center transition-colors opacity-0 group-hover:opacity-100"
            style={{ background: "rgba(108,92,231,.06)" }}>
            <MoreHorizontal className="w-3.5 h-3.5 text-gray-400" strokeWidth={1.8} />
          </button>
          {open && (
            <div className="absolute right-0 top-8 z-30 py-1.5 min-w-[160px] animate-float-up"
              style={{
                background: "rgba(255,255,255,.96)",
                border: "1px solid rgba(108,92,231,.12)",
                borderRadius: 14,
                boxShadow: "0 8px 32px rgba(0,0,0,.1), 0 0 0 1px rgba(108,92,231,.06)",
                backdropFilter: "blur(16px)",
              }}>
              {(actions ?? ["Ver detalhes", "Ver histórico", "Exportar"]).map(a => (
                <button key={a} onClick={() => setOpen(false)}
                  className="w-full text-left px-4 py-2 text-[12px] font-medium text-gray-600 hover:bg-indigo-50/60 hover:text-indigo-600 transition-colors first:rounded-t-xl last:rounded-b-xl">
                  {a}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="text-[28px] font-bold tracking-tight text-gray-900 leading-none">{value}</div>
      <div className="text-[12px] font-medium text-gray-400 mt-1.5">{label}</div>

      {(badge || trend !== undefined) && (
        <div className="flex items-center gap-2 mt-2.5">
          {badge && <NeonBadge variant={badgeVariant}>{badge}</NeonBadge>}
          {trend !== undefined && (
            <span className="flex items-center gap-0.5 text-[11px] font-semibold"
              style={{ color: trend >= 0 ? "#10b981" : "#ef4444" }}>
              <ArrowUpRight className="w-3 h-3" strokeWidth={2.5}
                style={{ transform: trend < 0 ? "rotate(90deg)" : undefined }} />
              {Math.abs(trend)}%
            </span>
          )}
        </div>
      )}
    </div>
  );
}

/* ──────────────────────────────────────────
   CUSTOM CHART TOOLTIP
────────────────────────────────────────── */
function ChartTip({ active, payload, label }: { active?: boolean; payload?: { name: string; value: number; color: string }[]; label?: string }) {
  if (!active || !payload?.length) return null;
  return (
    <div className="px-3.5 py-2.5 animate-float-up"
      style={{
        background: "rgba(17,14,38,.92)",
        border: "1px solid rgba(108,92,231,.3)",
        borderRadius: 12,
        boxShadow: "0 8px 24px rgba(0,0,0,.25), 0 0 12px rgba(108,92,231,.15)",
        backdropFilter: "blur(12px)",
      }}>
      <div className="text-[11px] font-semibold text-indigo-200 mb-1.5">{label}</div>
      {payload.map(p => (
        <div key={p.name} className="flex items-center gap-2 text-[11px]">
          <span className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: p.color }} />
          <span className="text-white/60 capitalize">{p.name}</span>
          <span className="font-bold text-white ml-auto pl-4">{p.value}</span>
        </div>
      ))}
    </div>
  );
}

/* ──────────────────────────────────────────
   TODO ITEM (right panel)
────────────────────────────────────────── */
function TodoItem({ icon: Icon, title, sub, done }: { icon: React.ElementType; title: string; sub: string; done?: boolean }) {
  return (
    <div className="flex items-center gap-3 py-3 border-b last:border-0 transition-colors hover:bg-indigo-50/30 rounded-xl px-1 -mx-1 group cursor-pointer"
      style={{ borderColor: "rgba(108,92,231,.06)" }}>
      <div className="w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0 transition-all group-hover:scale-105"
        style={{
          background: done ? "rgba(16,185,129,.08)" : "rgba(108,92,231,.07)",
          border: `1px solid ${done ? "rgba(16,185,129,.15)" : "rgba(108,92,231,.1)"}`,
        }}>
        <Icon className="w-3.5 h-3.5 transition-colors"
          style={{ strokeWidth: 1.8, color: done ? "#10b981" : "#6C5CE7" }} />
      </div>
      <div className="flex-1 min-w-0">
        <div className="text-[12.5px] font-semibold leading-snug truncate transition-colors"
          style={{ color: done ? "#9ca3af" : "#1e1b4b", textDecoration: done ? "line-through" : undefined }}>
          {title}
        </div>
        <div className="text-[11px] mt-0.5" style={{ color: done ? "#c4b5fd" : "#a5b4fc" }}>{sub}</div>
      </div>
      {done && <CheckCircle2 className="w-4 h-4 flex-shrink-0" style={{ color: "#10b981", strokeWidth: 1.8 }} />}
    </div>
  );
}

/* ──────────────────────────────────────────
   MAIN DASHBOARD
────────────────────────────────────────── */
const V_COLOR   = "#6C5CE7";
const V_COLOR2  = "#a78bfa";
const AREA_GRAD_DAMA  = "areaGradDama";
const AREA_GRAD_LUDO  = "areaGradLudo";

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

  const totalM = (stats?.totalMatchesDama ?? 0) + (stats?.totalMatchesLudo ?? 0);

  return (
    <div className="flex gap-5 px-5 pb-6">

      {/* ═══════════════ MAIN COLUMN ═══════════════ */}
      <div className="flex-1 min-w-0 space-y-4">

        {/* Greeting */}
        <div className="flex items-center justify-between">
          <div className="animate-float-up">
            <h1 className="text-[22px] font-extrabold tracking-tight text-gray-900">
              Bom dia, <span style={{
                background: "linear-gradient(135deg, #6C5CE7 0%, #a78bfa 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}>Admin!</span>
            </h1>
            <p className="text-[13px] font-medium mt-0.5" style={{ color: "#9ca3af" }}>
              Aqui está o resumo da plataforma GameZone
            </p>
          </div>
          <div className="flex items-center gap-1.5">
            {[ChevronLeft, ChevronRight].map((Icon, i) => (
              <button key={i} className="w-7 h-7 rounded-xl flex items-center justify-center transition-all hover:-translate-y-0.5"
                style={{
                  background: "rgba(255,255,255,.85)",
                  border: "1px solid rgba(108,92,231,.1)",
                  boxShadow: "0 1px 4px rgba(0,0,0,.05)",
                }}>
                <Icon className="w-3.5 h-3.5 text-gray-500" strokeWidth={2.2} />
              </button>
            ))}
          </div>
        </div>

        {/* ── 4 Stat cards ── */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          {sLoad ? Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="gz-card h-[120px] animate-pulse" />
          )) : (<>
            <StatCard label="Partidas ao Vivo"  value={stats?.liveMatches ?? 0}       icon={Zap}     badge="ao vivo"  badgeVariant="live"   trend={12} />
            <StatCard label="Jogadores Online"  value={stats?.onlinePlayers ?? 0}     icon={Users}   badge="ativos"  badgeVariant="purple" trend={8}  />
            <StatCard label="Apostas Ativas"    value={stats?.activeBets ?? 0}        icon={Coins}   badge="pendente" badgeVariant="warn"
              actions={["Ver apostas ativas", "Cancelar todas", "Exportar"]} />
            <StatCard label="Saques Pendentes"  value={stats?.pendingWithdrawals ?? 0} icon={Landmark} badge={`${stats?.pendingWithdrawals ?? 0} aguard.`} badgeVariant="warn"
              actions={["Aprovar todos", "Ver detalhes"]} />
          </>)}
        </div>

        {/* ── Secondary metrics ── */}
        <div className="grid grid-cols-2 gap-3">
          {/* Volume */}
          <div className="gz-card p-5 gz-shine group">
            <div className="flex items-start justify-between">
              <div>
                <div className="text-[11px] font-bold uppercase tracking-widest mb-2" style={{ color: "#c4b5fd" }}>
                  Volume de Apostas
                </div>
                <div className="text-[30px] font-extrabold tracking-tight text-gray-900 leading-none">
                  R$ {(stats?.totalBetVolume ?? 0).toLocaleString("pt-BR", { minimumFractionDigits: 2 })}
                </div>
              </div>
              <TrendingUp className="w-5 h-5 mt-1 opacity-20 group-hover:opacity-60 transition-opacity"
                style={{ color: V_COLOR, strokeWidth: 1.6 }} />
            </div>
            <div className="flex items-center gap-2 mt-3">
              <NeonBadge variant="live">+12.4%</NeonBadge>
              <span className="text-[11px] font-medium" style={{ color: "#9ca3af" }}>vs semana anterior</span>
            </div>
          </div>

          {/* Reports */}
          <div className="gz-card p-5 gz-shine group">
            <div className="flex items-start justify-between">
              <div>
                <div className="text-[11px] font-bold uppercase tracking-widest mb-2" style={{ color: "#c4b5fd" }}>
                  Denúncias Pendentes
                </div>
                <div className="text-[30px] font-extrabold tracking-tight text-gray-900 leading-none">
                  {stats?.pendingReports ?? 0}
                </div>
              </div>
              <Flag className="w-5 h-5 mt-1 opacity-20 group-hover:opacity-60 transition-opacity"
                style={{ color: "#ef4444", strokeWidth: 1.6 }} />
            </div>
            <div className="flex items-center gap-2 mt-3">
              <NeonBadge variant="danger">urgente</NeonBadge>
              <span className="text-[11px] font-medium" style={{ color: "#9ca3af" }}>aguardando revisão</span>
            </div>
          </div>
        </div>

        {/* ── Area Chart ── */}
        <div className="gz-card p-5">
          <div className="flex items-center justify-between mb-4">
            <div>
              <div className="text-[14px] font-bold text-gray-800">Partidas por dia</div>
              <div className="text-[11px] font-medium mt-0.5" style={{ color: "#9ca3af" }}>
                Últimos 7 dias · Dama vs Ludo
              </div>
            </div>
            <div className="flex items-center gap-4 text-[11px] font-semibold" style={{ color: "#9ca3af" }}>
              <span className="flex items-center gap-1.5">
                <span className="w-6 h-[2px] rounded-full" style={{ background: V_COLOR }} />
                Dama
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-6 h-[2px] rounded-full" style={{ background: V_COLOR2 }} />
                Ludo
              </span>
            </div>
          </div>

          <ResponsiveContainer width="100%" height={165}>
            <AreaChart data={chartData} margin={{ top: 5, right: 4, bottom: 0, left: -22 }}>
              <defs>
                <linearGradient id={AREA_GRAD_DAMA} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%"   stopColor={V_COLOR}  stopOpacity={0.25} />
                  <stop offset="100%" stopColor={V_COLOR}  stopOpacity={0} />
                </linearGradient>
                <linearGradient id={AREA_GRAD_LUDO} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%"   stopColor={V_COLOR2} stopOpacity={0.18} />
                  <stop offset="100%" stopColor={V_COLOR2} stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(108,92,231,.06)" vertical={false} />
              <XAxis dataKey="date" tick={{ fontSize: 10, fill: "#c4b5fd", fontWeight: 600 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 10, fill: "#c4b5fd", fontWeight: 600 }} axisLine={false} tickLine={false} />
              <Tooltip content={<ChartTip />} cursor={{ stroke: "rgba(108,92,231,.12)", strokeWidth: 1 }} />
              <Area type="monotoneX" dataKey="dama" stroke={V_COLOR} strokeWidth={2} fill={`url(#${AREA_GRAD_DAMA})`}
                dot={{ r: 3.5, fill: V_COLOR, strokeWidth: 2, stroke: "#fff" }}
                activeDot={{ r: 5, fill: V_COLOR, strokeWidth: 2.5, stroke: "#fff", style: { filter: `drop-shadow(0 0 6px ${V_COLOR})` } }} />
              <Area type="monotoneX" dataKey="ludo" stroke={V_COLOR2} strokeWidth={2} fill={`url(#${AREA_GRAD_LUDO})`}
                strokeDasharray="6 3"
                dot={{ r: 3.5, fill: V_COLOR2, strokeWidth: 2, stroke: "#fff" }}
                activeDot={{ r: 5, fill: V_COLOR2, strokeWidth: 2.5, stroke: "#fff" }} />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* ── Live Matches Table ── */}
        <div className="gz-card overflow-hidden">
          <div className="flex items-center justify-between px-5 py-4"
            style={{ borderBottom: "1px solid rgba(108,92,231,.06)" }}>
            <div className="text-[14px] font-bold text-gray-800">Partidas Recentes</div>
            <div className="flex items-center gap-2">
              <LiveDot />
              <NeonBadge variant="live">ao vivo</NeonBadge>
            </div>
          </div>

          {(live ?? []).length === 0 ? (
            <div className="px-5 py-10 text-center">
              <Gamepad2 className="w-8 h-8 mx-auto mb-2 opacity-20" style={{ color: V_COLOR }} strokeWidth={1.4} />
              <div className="text-[13px] font-medium" style={{ color: "#9ca3af" }}>Nenhuma partida ao vivo</div>
            </div>
          ) : (live ?? []).map((m, i) => (
            <div key={m.id} className="gz-tr flex items-center gap-4 px-5 py-3.5"
              style={{
                borderBottom: i < (live ?? []).length - 1 ? "1px solid rgba(108,92,231,.04)" : "none",
                animationDelay: `${i * 60}ms`,
              }}>
              {/* Game avatar */}
              <div className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 font-extrabold text-[11px] text-white"
                style={{
                  background: m.game === "dama"
                    ? `linear-gradient(135deg, ${V_COLOR}, #4f46e5)`
                    : `linear-gradient(135deg, ${V_COLOR2}, #8b5cf6)`,
                  boxShadow: `0 4px 12px ${m.game === "dama" ? "rgba(108,92,231,.35)" : "rgba(167,139,250,.35)"}`,
                }}>
                {m.game === "dama" ? "D" : "L"}
              </div>

              {/* Players */}
              <div className="flex items-center gap-2 flex-1 min-w-0">
                <Avatar seed={m.player1Name} size={26} />
                <span className="text-[13px] font-bold text-gray-800 truncate">{m.player1Name}</span>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full flex-shrink-0"
                  style={{ background: "rgba(108,92,231,.08)", color: "#6C5CE7" }}>VS</span>
                <span className="text-[13px] font-bold text-gray-800 truncate">{m.player2Name}</span>
                <Avatar seed={m.player2Name} size={26} />
              </div>

              {/* Amount */}
              <div className="text-[13px] font-bold flex-shrink-0" style={{ color: V_COLOR }}>
                R$ {m.betAmount.toFixed(2)}
              </div>

              {/* Live badge */}
              <div className="flex items-center gap-1.5 flex-shrink-0">
                <LiveDot />
                <span className="text-[11px] font-semibold" style={{ color: "#10b981" }}>Ao vivo</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ═══════════════ RIGHT PANEL ═══════════════ */}
      <div className="w-64 flex-shrink-0 space-y-3">

        {/* Platform Status card */}
        <div className="gz-card p-5">
          <div className="flex items-center justify-between mb-1">
            <div className="text-[14px] font-bold text-gray-800">Status da Plataforma</div>
            <span className="w-1.5 h-1.5 rounded-full animate-pulse-dot" style={{ background: "#10b981", boxShadow: "0 0 6px rgba(16,185,129,.5)" }} />
          </div>
          <div className="text-[11px] font-medium mb-4" style={{ color: "#10b981" }}>Operacional</div>

          {/* Capacity bar */}
          <div className="mb-4">
            <div className="flex justify-between text-[11px] font-semibold mb-2">
              <span style={{ color: "#9ca3af" }}>Capacidade</span>
              <span style={{ color: "#6C5CE7" }}>82%</span>
            </div>
            <div className="h-2 rounded-full overflow-hidden" style={{ background: "rgba(108,92,231,.08)" }}>
              <div className="h-full rounded-full transition-all duration-1000"
                style={{
                  width: "82%",
                  background: `linear-gradient(90deg, ${V_COLOR}, ${V_COLOR2})`,
                  boxShadow: `0 0 8px rgba(108,92,231,.4)`,
                }} />
            </div>
          </div>

          <div className="space-y-2 mb-4 text-[12px]">
            {[
              { label: "API", ok: true },
              { label: "Database", ok: true },
              { label: "WebSocket", ok: true },
            ].map(s => (
              <div key={s.label} className="flex items-center justify-between">
                <span style={{ color: "#9ca3af" }}>{s.label}</span>
                <span className="flex items-center gap-1.5 font-semibold" style={{ color: "#10b981" }}>
                  <span className="w-1.5 h-1.5 rounded-full" style={{ background: "#10b981", boxShadow: "0 0 4px rgba(16,185,129,.5)" }} />
                  Online
                </span>
              </div>
            ))}
          </div>

          <button className="gz-shine w-full py-2.5 rounded-xl text-[12px] font-bold text-white transition-all hover:-translate-y-0.5 hover:shadow-lg"
            style={{
              background: `linear-gradient(135deg, ${V_COLOR}, #4f46e5)`,
              boxShadow: "0 4px 16px rgba(108,92,231,.35)",
            }}>
            Ver diagnóstico
          </button>
        </div>

        {/* Game Breakdown */}
        <div className="gz-card p-5">
          <div className="text-[14px] font-bold text-gray-800 mb-4">Por Jogo</div>
          {breakdown ? [
            { label: "Dama", matches: breakdown.damaMatches, vol: breakdown.damaBetVolume, color: V_COLOR },
            { label: "Ludo", matches: breakdown.ludoMatches, vol: breakdown.ludoBetVolume, color: V_COLOR2 },
          ].map(g => {
            const tot = breakdown.damaMatches + breakdown.ludoMatches;
            const pct = tot > 0 ? Math.round((g.matches / tot) * 100) : 50;
            return (
              <div key={g.label} className="mb-4 last:mb-0">
                <div className="flex justify-between text-[12px] font-semibold mb-1.5">
                  <span style={{ color: "#374151" }}>{g.label}</span>
                  <span style={{ color: g.color }}>{g.matches} partidas</span>
                </div>
                <div className="h-1.5 rounded-full overflow-hidden mb-1" style={{ background: "rgba(108,92,231,.08)" }}>
                  <div className="h-full rounded-full transition-all duration-1000"
                    style={{ width: `${pct}%`, background: g.color, boxShadow: `0 0 6px ${g.color}66` }} />
                </div>
                <div className="text-[11px] font-medium" style={{ color: "#9ca3af" }}>
                  R$ {g.vol.toFixed(2)} · {pct}%
                </div>
              </div>
            );
          }) : (
            <div className="space-y-4">
              <div className="h-12 rounded-xl animate-pulse" style={{ background: "rgba(108,92,231,.05)" }} />
              <div className="h-12 rounded-xl animate-pulse" style={{ background: "rgba(108,92,231,.05)" }} />
            </div>
          )}
        </div>

        {/* Pending Actions (To-do style) */}
        <div className="gz-card p-5">
          <div className="text-[14px] font-bold text-gray-800 mb-1">Ações Pendentes</div>
          <TodoItem icon={Landmark}      title="Aprovar saques"         sub={`${stats?.pendingWithdrawals ?? 0} saques aguardando`} />
          <TodoItem icon={Flag}          title="Revisar denúncias"      sub={`${stats?.pendingReports ?? 0} denúncias novas`} />
          <TodoItem icon={AlertTriangle} title="Alertas de fraude"      sub="2 alertas críticos ativos" />
          <TodoItem icon={ClipboardList} title="Relatório semanal"      sub="Gerar relatório de apostas" done />
        </div>

        {/* Event card */}
        <div className="gz-card p-5 relative overflow-hidden gz-shine">
          <div className="absolute top-0 right-0 w-24 h-24 pointer-events-none"
            style={{ background: `radial-gradient(circle at top right, rgba(108,92,231,.12) 0%, transparent 65%)` }} />
          <div className="flex items-start gap-2.5 relative">
            <div className="w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0 mt-0.5"
              style={{ background: `linear-gradient(135deg, ${V_COLOR}, #4f46e5)`, boxShadow: "0 4px 12px rgba(108,92,231,.35)" }}>
              <Trophy className="w-4 h-4 text-white" strokeWidth={1.8} />
            </div>
            <div>
              <div className="text-[13px] font-bold text-gray-800">Torneio de Dama</div>
              <div className="text-[11px] font-medium mt-0.5" style={{ color: "#9ca3af" }}>
                {new Date().toLocaleDateString("pt-BR")} · 20:00
              </div>
              <div className="text-[11px] mt-1.5 leading-relaxed" style={{ color: "#6b7280" }}>
                Torneio especial com premiação de R$ 5.000. Inscrições abertas.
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
