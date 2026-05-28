import { useGetDashboardStats, useGetMatchesOverTime, useGetBetsOverTime, useGetGameBreakdown, useListMatches } from "@workspace/api-client-react";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { Users, Gamepad2, Coins, Landmark, Flag, TrendingUp, Zap } from "lucide-react";

function StatCard({ label, value, icon: Icon, color, sub }: { label: string; value: number | string; icon: React.ElementType; color: string; sub?: string }) {
  return (
    <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 flex items-center gap-4">
      <div className={`w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 ${color}`}>
        <Icon className="w-5 h-5 text-white" />
      </div>
      <div className="min-w-0">
        <div className="text-2xl font-bold text-gray-900">{value}</div>
        <div className="text-sm text-gray-500 truncate">{label}</div>
        {sub && <div className="text-xs text-indigo-500 font-medium mt-0.5">{sub}</div>}
      </div>
    </div>
  );
}

function StatusBadge({ status }: { status: string }) {
  const map: Record<string, string> = {
    live: "bg-green-100 text-green-700",
    finished: "bg-gray-100 text-gray-600",
    pending: "bg-amber-100 text-amber-700",
  };
  return (
    <span className={`text-xs font-semibold px-2.5 py-0.5 rounded-full capitalize ${map[status] ?? "bg-gray-100 text-gray-500"}`}>
      {status === "live" && <span className="inline-block w-1.5 h-1.5 rounded-full bg-green-500 mr-1.5 animate-pulse" />}
      {status}
    </span>
  );
}

export default function Dashboard() {
  const { data: stats, isLoading: statsLoading } = useGetDashboardStats();
  const { data: matchesTime } = useGetMatchesOverTime();
  const { data: betsTime } = useGetBetsOverTime();
  const { data: breakdown } = useGetGameBreakdown();
  const { data: matches } = useListMatches({ status: "live" });

  const chartData = (matchesTime ?? []).map((p, i) => ({
    ...p,
    betDama: betsTime?.[i]?.dama ?? 0,
    betLudo: betsTime?.[i]?.ludo ?? 0,
    date: p.date.slice(5),
  }));

  return (
    <div className="flex gap-6 p-6 min-h-screen">
      {/* Main content */}
      <div className="flex-1 min-w-0">
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-900">Bom dia, Admin!</h1>
          <p className="text-sm text-gray-500 mt-0.5">Aqui está o resumo da plataforma</p>
        </div>

        {/* Stats row */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          {statsLoading ? (
            Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="bg-white rounded-2xl p-5 h-20 animate-pulse border border-gray-100" />
            ))
          ) : (
            <>
              <StatCard label="Partidas ao Vivo" value={stats?.liveMatches ?? 0} icon={Zap} color="bg-green-500" sub="Em andamento" />
              <StatCard label="Jogadores Online" value={stats?.onlinePlayers ?? 0} icon={Users} color="bg-indigo-600" sub="Ativos agora" />
              <StatCard label="Apostas Ativas" value={stats?.activeBets ?? 0} icon={Coins} color="bg-purple-600" sub="Aguardando" />
              <StatCard label="Saques Pendentes" value={stats?.pendingWithdrawals ?? 0} icon={Landmark} color="bg-amber-500" sub="Para aprovar" />
            </>
          )}
        </div>

        {/* Secondary stats */}
        <div className="grid grid-cols-3 gap-4 mb-6">
          <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
            <div className="text-xs text-gray-400 font-medium uppercase tracking-wide mb-1">Volume de Apostas</div>
            <div className="text-2xl font-bold text-gray-900">R$ {(stats?.totalBetVolume ?? 0).toLocaleString("pt-BR", { minimumFractionDigits: 2 })}</div>
            <div className="text-xs text-indigo-500 font-medium mt-1 flex items-center gap-1"><TrendingUp className="w-3 h-3" /> Total acumulado</div>
          </div>
          <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
            <div className="text-xs text-gray-400 font-medium uppercase tracking-wide mb-1">Denúncias Pendentes</div>
            <div className="text-2xl font-bold text-gray-900">{stats?.pendingReports ?? 0}</div>
            <div className="text-xs text-red-500 font-medium mt-1 flex items-center gap-1"><Flag className="w-3 h-3" /> Aguardando revisão</div>
          </div>
          <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
            <div className="text-xs text-gray-400 font-medium uppercase tracking-wide mb-1">Partidas em 24h</div>
            <div className="text-2xl font-bold text-gray-900">{stats?.totalMatches24h ?? 0}</div>
            <div className="text-xs text-gray-500 mt-1">Dama: {stats?.totalMatchesDama ?? 0} / Ludo: {stats?.totalMatchesLudo ?? 0}</div>
          </div>
        </div>

        {/* Charts */}
        <div className="grid grid-cols-2 gap-4 mb-6">
          <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
            <div className="flex items-center justify-between mb-4">
              <div>
                <div className="font-semibold text-gray-800 text-sm">Partidas por dia</div>
                <div className="text-xs text-gray-400">Últimos 7 dias</div>
              </div>
              <div className="flex items-center gap-3 text-xs text-gray-500">
                <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-full bg-indigo-500 inline-block" />Dama</span>
                <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-full bg-purple-400 inline-block" />Ludo</span>
              </div>
            </div>
            <ResponsiveContainer width="100%" height={140}>
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="colorDama" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="colorLudo" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#a78bfa" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#a78bfa" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f5" />
                <XAxis dataKey="date" tick={{ fontSize: 11, fill: "#9ca3af" }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: "#9ca3af" }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={{ borderRadius: "12px", border: "none", boxShadow: "0 4px 20px rgba(0,0,0,0.1)", fontSize: "12px" }} />
                <Area type="monotone" dataKey="dama" stroke="#6366f1" strokeWidth={2} fill="url(#colorDama)" />
                <Area type="monotone" dataKey="ludo" stroke="#a78bfa" strokeWidth={2} fill="url(#colorLudo)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
            <div className="flex items-center justify-between mb-4">
              <div>
                <div className="font-semibold text-gray-800 text-sm">Volume de apostas (R$)</div>
                <div className="text-xs text-gray-400">Últimos 7 dias</div>
              </div>
              <div className="flex items-center gap-3 text-xs text-gray-500">
                <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-full bg-indigo-500 inline-block" />Dama</span>
                <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-full bg-purple-400 inline-block" />Ludo</span>
              </div>
            </div>
            <ResponsiveContainer width="100%" height={140}>
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="colorBetDama" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="colorBetLudo" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#a78bfa" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#a78bfa" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f5" />
                <XAxis dataKey="date" tick={{ fontSize: 11, fill: "#9ca3af" }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: "#9ca3af" }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={{ borderRadius: "12px", border: "none", boxShadow: "0 4px 20px rgba(0,0,0,0.1)", fontSize: "12px" }} formatter={(val: number) => [`R$ ${val.toFixed(2)}`, ""]} />
                <Area type="monotone" dataKey="betDama" name="Dama" stroke="#6366f1" strokeWidth={2} fill="url(#colorBetDama)" />
                <Area type="monotone" dataKey="betLudo" name="Ludo" stroke="#a78bfa" strokeWidth={2} fill="url(#colorBetLudo)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Live matches */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100">
          <div className="px-5 py-4 border-b border-gray-50 flex items-center justify-between">
            <div className="font-semibold text-gray-800 text-sm">Partidas ao Vivo</div>
            <span className="flex items-center gap-1.5 text-xs text-green-600 font-medium bg-green-50 px-2.5 py-1 rounded-full">
              <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
              Ao vivo
            </span>
          </div>
          <div className="divide-y divide-gray-50">
            {(matches ?? []).length === 0 ? (
              <div className="px-5 py-8 text-center text-sm text-gray-400">Nenhuma partida ao vivo</div>
            ) : (
              (matches ?? []).map((m) => (
                <div key={m.id} data-testid={`match-row-${m.id}`} className="px-5 py-3.5 flex items-center justify-between hover:bg-gray-50/50 transition-colors">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-indigo-50 flex items-center justify-center">
                      <Gamepad2 className="w-4 h-4 text-indigo-500" />
                    </div>
                    <div>
                      <div className="text-sm font-medium text-gray-800">{m.player1Name} vs {m.player2Name}</div>
                      <div className="text-xs text-gray-400 capitalize">{m.game} · Aposta: R$ {m.betAmount.toFixed(2)}</div>
                    </div>
                  </div>
                  <StatusBadge status={m.status} />
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      {/* Right panel */}
      <div className="w-72 flex-shrink-0 space-y-4">
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
          <div className="font-semibold text-gray-800 text-sm mb-1">Breakdown por Jogo</div>
          <div className="text-xs text-gray-400 mb-4">Estatísticas gerais</div>
          {breakdown ? (
            <div className="space-y-3">
              <div>
                <div className="flex justify-between text-xs mb-1.5">
                  <span className="font-medium text-gray-600">Dama</span>
                  <span className="font-semibold text-indigo-600">{breakdown.damaMatches} partidas</span>
                </div>
                <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                  <div className="h-full bg-indigo-500 rounded-full transition-all" style={{ width: `${breakdown.damaMatches + breakdown.ludoMatches > 0 ? (breakdown.damaMatches / (breakdown.damaMatches + breakdown.ludoMatches)) * 100 : 50}%` }} />
                </div>
                <div className="text-xs text-gray-400 mt-1">Volume: R$ {breakdown.damaBetVolume.toFixed(2)}</div>
              </div>
              <div>
                <div className="flex justify-between text-xs mb-1.5">
                  <span className="font-medium text-gray-600">Ludo</span>
                  <span className="font-semibold text-purple-600">{breakdown.ludoMatches} partidas</span>
                </div>
                <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                  <div className="h-full bg-purple-400 rounded-full transition-all" style={{ width: `${breakdown.damaMatches + breakdown.ludoMatches > 0 ? (breakdown.ludoMatches / (breakdown.damaMatches + breakdown.ludoMatches)) * 100 : 50}%` }} />
                </div>
                <div className="text-xs text-gray-400 mt-1">Volume: R$ {breakdown.ludoBetVolume.toFixed(2)}</div>
              </div>
            </div>
          ) : (
            <div className="space-y-3">
              <div className="h-12 bg-gray-50 rounded-xl animate-pulse" />
              <div className="h-12 bg-gray-50 rounded-xl animate-pulse" />
            </div>
          )}
        </div>

        <div className="bg-gradient-to-br from-indigo-600 to-purple-700 rounded-2xl p-5 text-white shadow-lg">
          <div className="font-semibold text-sm mb-1">Status da Plataforma</div>
          <div className="text-xs text-indigo-200 mb-4">Monitoramento em tempo real</div>
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-xs text-indigo-200">API Status</span>
              <span className="text-xs font-semibold text-green-300 flex items-center gap-1.5"><span className="w-1.5 h-1.5 rounded-full bg-green-400" />Online</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-xs text-indigo-200">Partidas Ativas</span>
              <span className="text-xs font-semibold text-white">{stats?.liveMatches ?? "—"}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-xs text-indigo-200">Jogadores Online</span>
              <span className="text-xs font-semibold text-white">{stats?.onlinePlayers ?? "—"}</span>
            </div>
            <div className="w-full h-1.5 bg-white/20 rounded-full mt-2">
              <div className="h-full bg-white/80 rounded-full" style={{ width: "82%" }} />
            </div>
            <div className="text-xs text-indigo-200 text-center">Capacidade do servidor: 82%</div>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
          <div className="font-semibold text-gray-800 text-sm mb-3">Ações Pendentes</div>
          <div className="space-y-3">
            {[
              { label: "Aprovar saques", count: stats?.pendingWithdrawals ?? 0, color: "text-amber-600 bg-amber-50" },
              { label: "Revisar denúncias", count: stats?.pendingReports ?? 0, color: "text-red-600 bg-red-50" },
              { label: "Apostas ativas", count: stats?.activeBets ?? 0, color: "text-indigo-600 bg-indigo-50" },
            ].map((item) => (
              <div key={item.label} className="flex items-center justify-between">
                <span className="text-xs text-gray-600">{item.label}</span>
                <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${item.color}`}>{item.count}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
