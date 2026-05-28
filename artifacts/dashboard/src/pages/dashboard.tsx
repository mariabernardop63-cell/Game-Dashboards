import {
  useGetDashboardStats,
  useGetMatchesOverTime,
  useGetBetsOverTime,
  useGetGameBreakdown,
  useListMatches,
} from "@workspace/api-client-react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import {
  Zap,
  Users,
  Coins,
  Landmark,
  TrendingUp,
  Flag,
  MoreHorizontal,
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
  Clock,
  ClipboardList,
  AlertTriangle,
  Gamepad2,
} from "lucide-react";
import { useState } from "react";

/* ─── Stat card exactly like Dappr ─── */
function StatCard({
  label,
  value,
  icon: Icon,
  sub,
  actions,
}: {
  label: string;
  value: number | string;
  icon: React.ElementType;
  sub?: string;
  actions?: { label: string }[];
}) {
  const [open, setOpen] = useState(false);
  return (
    <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 relative select-none">
      {/* top row */}
      <div className="flex items-center justify-between mb-3">
        <Icon className="w-[18px] h-[18px] text-gray-400" strokeWidth={1.6} />
        <button
          onClick={() => setOpen((o) => !o)}
          className="w-6 h-6 rounded-lg flex items-center justify-center hover:bg-gray-100 transition-colors"
        >
          <MoreHorizontal className="w-4 h-4 text-gray-400" strokeWidth={1.8} />
        </button>
        {/* dropdown */}
        {open && (
          <div className="absolute right-4 top-10 z-20 bg-white rounded-xl shadow-lg border border-gray-100 py-1 min-w-[160px]">
            {(actions ?? [
              { label: "Ver detalhes" },
              { label: "Ver histórico" },
              { label: "Exportar dados" },
            ]).map((a) => (
              <button
                key={a.label}
                onClick={() => setOpen(false)}
                className="w-full text-left px-4 py-2 text-xs text-gray-600 hover:bg-gray-50 transition-colors"
              >
                {a.label}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* value */}
      <div className="text-[26px] font-bold text-gray-900 leading-tight">{value}</div>

      {/* label */}
      <div className="text-[13px] text-gray-500 mt-0.5">{label}</div>

      {/* sub badge */}
      {sub && (
        <div className="flex items-center gap-1 mt-2">
          <span className="text-[11px] font-semibold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">
            {sub}
          </span>
        </div>
      )}
    </div>
  );
}

/* ─── To-do item (right panel) ─── */
function TodoItem({
  icon: Icon,
  title,
  time,
  done,
}: {
  icon: React.ElementType;
  title: string;
  time: string;
  done?: boolean;
}) {
  return (
    <div className="flex items-start gap-3 py-2.5 border-b border-gray-50 last:border-0">
      <div className="w-8 h-8 rounded-xl bg-gray-50 flex items-center justify-center flex-shrink-0 mt-0.5">
        <Icon className="w-4 h-4 text-gray-500" strokeWidth={1.6} />
      </div>
      <div className="flex-1 min-w-0">
        <div className={`text-[13px] font-medium leading-snug ${done ? "line-through text-gray-400" : "text-gray-800"}`}>
          {title}
        </div>
        <div className="text-[11px] text-gray-400 mt-0.5">{time}</div>
      </div>
      {done && <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-1" strokeWidth={1.8} />}
    </div>
  );
}

/* ─── Status badge ─── */
function LiveBadge() {
  return (
    <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-full">
      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
      Ao vivo
    </span>
  );
}

const GAME_COLORS = { dama: "#6C5CE7", ludo: "#a29bfe" };

/* ─── Custom tooltip ─── */
function ChartTooltip({ active, payload, label }: { active?: boolean; payload?: { name: string; value: number; color: string }[]; label?: string }) {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-white rounded-xl shadow-lg border border-gray-100 px-3 py-2 text-[11px]">
      <div className="font-semibold text-gray-600 mb-1">{label}</div>
      {payload.map((p) => (
        <div key={p.name} className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full" style={{ background: p.color }} />
          <span className="text-gray-500 capitalize">{p.name}:</span>
          <span className="font-bold text-gray-800">{p.value}</span>
        </div>
      ))}
    </div>
  );
}

export default function Dashboard() {
  const { data: stats, isLoading: statsLoading } = useGetDashboardStats();
  const { data: matchesTime } = useGetMatchesOverTime();
  const { data: betsTime } = useGetBetsOverTime();
  const { data: breakdown } = useGetGameBreakdown();
  const { data: liveMatches } = useListMatches({ status: "live" });

  const chartData = (matchesTime ?? []).map((p, i) => ({
    date: p.date.slice(5),
    dama: p.dama,
    ludo: p.ludo,
    betDama: betsTime?.[i]?.dama ?? 0,
    betLudo: betsTime?.[i]?.ludo ?? 0,
  }));

  const totalMatches = (stats?.totalMatchesDama ?? 0) + (stats?.totalMatchesLudo ?? 0);
  const winRate =
    totalMatches > 0
      ? `+${Math.round(((stats?.liveMatches ?? 0) / totalMatches) * 100)}%`
      : undefined;

  return (
    <div className="flex gap-5 px-6 pb-6 min-h-0">
      {/* ── Main column ── */}
      <div className="flex-1 min-w-0">

        {/* Greeting + nav arrows */}
        <div className="flex items-center justify-between mb-5">
          <div>
            <h1 className="text-[22px] font-bold text-gray-900">Bom dia, Admin!</h1>
            <p className="text-[13px] text-gray-400 mt-0.5">Resumo da plataforma GameZone</p>
          </div>
          <div className="flex items-center gap-1">
            <button className="w-7 h-7 rounded-lg border border-gray-200 bg-white flex items-center justify-center hover:bg-gray-50 transition-colors shadow-sm">
              <ChevronLeft className="w-3.5 h-3.5 text-gray-500" strokeWidth={2} />
            </button>
            <button className="w-7 h-7 rounded-lg border border-gray-200 bg-white flex items-center justify-center hover:bg-gray-50 transition-colors shadow-sm">
              <ChevronRight className="w-3.5 h-3.5 text-gray-500" strokeWidth={2} />
            </button>
          </div>
        </div>

        {/* ── 4 stat cards ── */}
        <div className="grid grid-cols-4 gap-3 mb-5">
          {statsLoading ? (
            Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="bg-white rounded-2xl p-5 h-[110px] animate-pulse border border-gray-100" />
            ))
          ) : (
            <>
              <StatCard
                label="Partidas ao Vivo"
                value={stats?.liveMatches ?? 0}
                icon={Zap}
                sub={winRate}
              />
              <StatCard
                label="Jogadores Online"
                value={stats?.onlinePlayers ?? 0}
                icon={Users}
                sub={`+${stats?.onlinePlayers ?? 0} ativos`}
              />
              <StatCard
                label="Apostas Ativas"
                value={stats?.activeBets ?? 0}
                icon={Coins}
                actions={[
                  { label: "Ver apostas ativas" },
                  { label: "Cancelar todas" },
                  { label: "Exportar relatório" },
                ]}
              />
              <StatCard
                label="Saques Pendentes"
                value={stats?.pendingWithdrawals ?? 0}
                icon={Landmark}
                actions={[
                  { label: "Aprovar todos" },
                  { label: "Ver detalhes" },
                ]}
              />
            </>
          )}
        </div>

        {/* ── Two mini stat cards ── */}
        <div className="grid grid-cols-2 gap-3 mb-5">
          <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm">
            <div className="flex items-center justify-between mb-1">
              <span className="text-[12px] text-gray-400 font-medium uppercase tracking-wide">Volume de Apostas</span>
              <TrendingUp className="w-4 h-4 text-gray-300" strokeWidth={1.6} />
            </div>
            <div className="text-[30px] font-bold text-gray-900 leading-none">
              R${" "}
              {(stats?.totalBetVolume ?? 0).toLocaleString("pt-BR", {
                minimumFractionDigits: 2,
              })}
            </div>
            <div className="mt-2 flex items-center gap-1.5">
              <span className="text-[11px] font-semibold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">
                +12.4%
              </span>
              <span className="text-[11px] text-gray-400">vs semana anterior</span>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm">
            <div className="flex items-center justify-between mb-1">
              <span className="text-[12px] text-gray-400 font-medium uppercase tracking-wide">Denúncias Pendentes</span>
              <Flag className="w-4 h-4 text-gray-300" strokeWidth={1.6} />
            </div>
            <div className="text-[30px] font-bold text-gray-900 leading-none">
              {stats?.pendingReports ?? 0}
            </div>
            <div className="mt-2 flex items-center gap-1.5">
              <span className="text-[11px] font-semibold text-rose-600 bg-rose-50 px-2 py-0.5 rounded-full">
                Urgente
              </span>
              <span className="text-[11px] text-gray-400">aguardando revisão</span>
            </div>
          </div>
        </div>

        {/* ── Chart ── */}
        <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm mb-5">
          <div className="flex items-center justify-between mb-4">
            <div>
              <div className="text-[14px] font-semibold text-gray-800">Partidas por dia</div>
              <div className="text-[11px] text-gray-400 mt-0.5">Últimos 7 dias VS semana anterior</div>
            </div>
            <div className="flex items-center gap-4 text-[11px] text-gray-400">
              <span className="flex items-center gap-1.5">
                <span className="w-5 h-[2px] rounded-full inline-block" style={{ background: GAME_COLORS.dama }} />
                Dama
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-5 h-[2px] rounded-full inline-block" style={{ background: GAME_COLORS.ludo }} />
                Ludo
              </span>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={160}>
            <LineChart data={chartData} margin={{ top: 4, right: 4, bottom: 0, left: -20 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f1f6" vertical={false} />
              <XAxis
                dataKey="date"
                tick={{ fontSize: 11, fill: "#c0bfd6" }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis
                tick={{ fontSize: 11, fill: "#c0bfd6" }}
                axisLine={false}
                tickLine={false}
              />
              <Tooltip content={<ChartTooltip />} cursor={{ stroke: "#e9e8f5", strokeWidth: 1 }} />
              <Line
                type="monotone"
                dataKey="dama"
                stroke={GAME_COLORS.dama}
                strokeWidth={2}
                dot={{ r: 3, fill: GAME_COLORS.dama, strokeWidth: 0 }}
                activeDot={{ r: 5, fill: GAME_COLORS.dama, strokeWidth: 2, stroke: "#fff" }}
              />
              <Line
                type="monotone"
                dataKey="ludo"
                stroke={GAME_COLORS.ludo}
                strokeWidth={2}
                dot={{ r: 3, fill: GAME_COLORS.ludo, strokeWidth: 0 }}
                activeDot={{ r: 5, fill: GAME_COLORS.ludo, strokeWidth: 2, stroke: "#fff" }}
                strokeDasharray="5 3"
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* ── Recent live matches (like "Recent emails") ── */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm">
          <div className="px-5 py-4 border-b border-gray-50 flex items-center justify-between">
            <div className="text-[14px] font-semibold text-gray-800">Partidas Recentes</div>
            <LiveBadge />
          </div>
          <div className="divide-y divide-gray-50">
            {(liveMatches ?? []).length === 0 ? (
              <div className="px-5 py-8 text-center text-[13px] text-gray-400">
                Nenhuma partida ao vivo
              </div>
            ) : (
              (liveMatches ?? []).map((m) => (
                <div
                  key={m.id}
                  className="px-5 py-3 flex items-center gap-4 hover:bg-gray-50/60 transition-colors"
                >
                  {/* Avatar-style game icon */}
                  <div className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 text-white text-[11px] font-bold shadow-sm"
                    style={{ background: m.game === "dama" ? GAME_COLORS.dama : GAME_COLORS.ludo }}>
                    {m.game === "dama" ? "D" : "L"}
                  </div>
                  {/* Player names */}
                  <div className="flex-1 min-w-0">
                    <div className="text-[13px] font-medium text-gray-800 truncate">
                      {m.player1Name} <span className="text-gray-400 font-normal">vs</span> {m.player2Name}
                    </div>
                    <div className="text-[11px] text-gray-400 mt-0.5 capitalize">{m.game}</div>
                  </div>
                  {/* Bet amount */}
                  <div className="text-[13px] font-semibold text-gray-700 flex-shrink-0">
                    R$ {m.betAmount.toFixed(2)}
                  </div>
                  {/* Time */}
                  <div className="text-[11px] text-gray-400 flex-shrink-0 w-16 text-right">
                    Ao vivo
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      {/* ── Right panel ── */}
      <div className="w-64 flex-shrink-0 space-y-3">

        {/* Platform status card (like "Formation status") */}
        <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm">
          <div className="text-[14px] font-semibold text-gray-800">Status da Plataforma</div>
          <div className="text-[12px] text-gray-400 mt-0.5 mb-4">
            {statsLoading ? "Carregando..." : "Operacional"}
          </div>

          {/* Progress bar */}
          <div className="mb-3">
            <div className="flex justify-between text-[11px] mb-1.5">
              <span className="text-gray-500 font-medium">Capacidade do servidor</span>
              <span className="font-bold text-gray-700">82%</span>
            </div>
            <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
              <div
                className="h-full rounded-full transition-all duration-700"
                style={{ width: "82%", background: "linear-gradient(90deg, #6C5CE7, #a29bfe)" }}
              />
            </div>
          </div>

          <div className="space-y-2 text-[12px]">
            <div className="flex justify-between">
              <span className="text-gray-400">API</span>
              <span className="font-semibold text-emerald-600 flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 inline-block" /> Online
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400">Database</span>
              <span className="font-semibold text-emerald-600 flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 inline-block" /> Conectado
              </span>
            </div>
          </div>

          <button
            className="w-full mt-4 py-2 rounded-xl text-[12px] font-semibold text-white transition-all hover:opacity-90"
            style={{ background: "linear-gradient(135deg, #6C5CE7, #5849c2)" }}
          >
            Ver diagnóstico
          </button>
        </div>

        {/* Breakdown donut-style */}
        <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm">
          <div className="text-[14px] font-semibold text-gray-800 mb-3">Por Jogo</div>
          {breakdown ? (
            <div className="space-y-3">
              {[
                {
                  game: "Dama",
                  matches: breakdown.damaMatches,
                  vol: breakdown.damaBetVolume,
                  color: GAME_COLORS.dama,
                },
                {
                  game: "Ludo",
                  matches: breakdown.ludoMatches,
                  vol: breakdown.ludoBetVolume,
                  color: GAME_COLORS.ludo,
                },
              ].map((g) => {
                const total = breakdown.damaMatches + breakdown.ludoMatches;
                const pct = total > 0 ? Math.round((g.matches / total) * 100) : 50;
                return (
                  <div key={g.game}>
                    <div className="flex justify-between text-[12px] mb-1">
                      <span className="font-medium text-gray-700">{g.game}</span>
                      <span className="font-bold" style={{ color: g.color }}>{g.matches} partidas</span>
                    </div>
                    <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
                      <div
                        className="h-full rounded-full transition-all duration-700"
                        style={{ width: `${pct}%`, background: g.color }}
                      />
                    </div>
                    <div className="text-[11px] text-gray-400 mt-1">
                      R$ {g.vol.toFixed(2)}
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="space-y-3">
              <div className="h-10 bg-gray-50 rounded-xl animate-pulse" />
              <div className="h-10 bg-gray-50 rounded-xl animate-pulse" />
            </div>
          )}
        </div>

        {/* To-do list (like Dappr's) */}
        <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm">
          <div className="text-[14px] font-semibold text-gray-800 mb-1">Ações Pendentes</div>
          <TodoItem
            icon={Landmark}
            title="Aprovar saques pendentes"
            time={`${stats?.pendingWithdrawals ?? 0} saques aguardando`}
          />
          <TodoItem
            icon={Flag}
            title="Revisar denúncias"
            time={`${stats?.pendingReports ?? 0} denúncias novas`}
          />
          <TodoItem
            icon={AlertTriangle}
            title="Verificar alertas de fraude"
            time="2 alertas de alta severidade"
          />
          <TodoItem
            icon={ClipboardList}
            title="Relatório semanal"
            time="Gerar relatório de apostas"
            done
          />
        </div>

        {/* Event card (like "Board meeting" in Dappr) */}
        <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm">
          <div className="flex items-start gap-2">
            <span className="w-2 h-2 rounded-full mt-1.5 flex-shrink-0" style={{ background: GAME_COLORS.dama }} />
            <div>
              <div className="text-[13px] font-semibold text-gray-800">Torneio de Dama</div>
              <div className="text-[11px] text-gray-400 mt-0.5">
                {new Date().toLocaleDateString("pt-BR")} às 20:00
              </div>
              <div className="text-[11px] text-gray-500 mt-1.5 leading-relaxed">
                Torneio especial com premiação de R$ 5.000. Inscrições abertas para todos os jogadores da plataforma.
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
