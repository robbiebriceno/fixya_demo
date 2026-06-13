"use client";

import {
  Users,
  Wrench,
  CheckCircle2,
  Wallet,
  Percent,
  Star,
  ArrowUpRight,
} from "lucide-react";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { AppHeader } from "@/components/app-header";
import { Card, Badge } from "@/components/ui";
import { Stars } from "@/components/stars";
import { CATEGORY_MAP } from "@/lib/categories";
import { adminStats, MOCK_SERVICES } from "@/lib/mock-data";
import { formatSoles, timeAgo } from "@/lib/utils";

const stats = adminStats();
const recent = MOCK_SERVICES.slice(40, 47);

const BAR_COLORS = ["#f59e0b", "#0ea5e9", "#8b5cf6", "#64748b", "#ec4899", "#14b8a6"];

export default function AdminDashboard() {
  const kpis = [
    { icon: Users, label: "Usuarios totales", value: stats.totalClients.toLocaleString("es-PE"), delta: "+12.4%", tone: "bg-brand-50 text-brand-600" },
    { icon: Wrench, label: "Técnicos activos", value: stats.totalTechnicians.toLocaleString("es-PE"), delta: "+8.1%", tone: "bg-emerald-50 text-emerald-600" },
    { icon: CheckCircle2, label: "Servicios completados", value: stats.completed.toLocaleString("es-PE"), delta: "+23.6%", tone: "bg-violet-50 text-violet-600" },
    { icon: Wallet, label: "Ingresos estimados", value: formatSoles(stats.revenue), delta: "+18.9%", tone: "bg-amber-50 text-amber-600" },
    { icon: Percent, label: "Comisión plataforma (18%)", value: formatSoles(stats.platformFee), delta: "+18.9%", tone: "bg-sky-50 text-sky-600" },
    { icon: Star, label: "Calificación promedio", value: `${stats.avgRating} ★`, delta: "+0.2", tone: "bg-rose-50 text-rose-600" },
  ];

  return (
    <div className="min-h-screen bg-slate-50">
      <AppHeader role="admin" />
      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-extrabold tracking-tight text-slate-900">
              Panel de control
            </h1>
            <p className="text-slate-500">Métricas del negocio · vista para inversionistas</p>
          </div>
          <Badge tone="green">● En vivo</Badge>
        </div>

        {/* KPIs */}
        <div className="mt-6 grid grid-cols-2 gap-3 lg:grid-cols-3">
          {kpis.map((k) => (
            <Card key={k.label} className="p-5">
              <div className="flex items-start justify-between">
                <span className={`flex h-10 w-10 items-center justify-center rounded-xl ${k.tone}`}>
                  <k.icon width={20} height={20} />
                </span>
                <span className="inline-flex items-center gap-0.5 text-xs font-bold text-success-600">
                  <ArrowUpRight width={13} height={13} /> {k.delta}
                </span>
              </div>
              <p className="mt-4 text-2xl font-extrabold text-slate-900">{k.value}</p>
              <p className="text-sm font-medium text-slate-500">{k.label}</p>
            </Card>
          ))}
        </div>

        {/* Charts */}
        <div className="mt-6 grid gap-4 lg:grid-cols-3">
          {/* Revenue */}
          <Card className="p-5 lg:col-span-2">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="font-bold text-slate-900">Ingresos mensuales</h2>
                <p className="text-sm text-slate-500">Últimos 6 meses (S/)</p>
              </div>
              <Badge tone="green">+18.9%</Badge>
            </div>
            <div className="mt-4 h-64">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={stats.byMonth} margin={{ left: -16, right: 8, top: 8 }}>
                  <defs>
                    <linearGradient id="rev" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#2563eb" stopOpacity={0.35} />
                      <stop offset="100%" stopColor="#2563eb" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#eef2f7" vertical={false} />
                  <XAxis dataKey="month" tickLine={false} axisLine={false} fontSize={12} stroke="#94a3b8" />
                  <YAxis tickLine={false} axisLine={false} fontSize={12} stroke="#94a3b8" />
                  <Tooltip
                    formatter={(v: number) => [formatSoles(v), "Ingresos"]}
                    contentStyle={{ borderRadius: 12, border: "1px solid #e2e8f0", fontSize: 13 }}
                  />
                  <Area type="monotone" dataKey="ingresos" stroke="#2563eb" strokeWidth={2.5} fill="url(#rev)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </Card>

          {/* Rating distribution */}
          <Card className="p-5">
            <h2 className="font-bold text-slate-900">Distribución de reseñas</h2>
            <p className="text-sm text-slate-500">{stats.completed.toLocaleString("es-PE")} valoraciones</p>
            <div className="mt-5 space-y-3">
              {stats.ratingDist.map((r, i) => {
                const max = Math.max(...stats.ratingDist.map((x) => x.count)) || 1;
                const pct = (r.count / max) * 100;
                return (
                  <div key={r.star} className="flex items-center gap-2 text-sm">
                    <span className="w-7 font-semibold text-slate-500">{r.star}</span>
                    <div className="h-2.5 flex-1 overflow-hidden rounded-full bg-slate-100">
                      <div
                        className="h-full rounded-full bg-amber-400"
                        style={{ width: `${Math.max(pct, 3)}%` }}
                      />
                    </div>
                    <span className="w-8 text-right text-xs font-semibold text-slate-400">{r.count}</span>
                  </div>
                );
              })}
            </div>
            <div className="mt-6 rounded-xl bg-amber-50 p-4 text-center">
              <p className="text-3xl font-extrabold text-amber-500">{stats.avgRating}</p>
              <Stars value={stats.avgRating} size={18} className="mt-1 justify-center" />
              <p className="mt-1 text-xs font-medium text-amber-700">calificación promedio</p>
            </div>
          </Card>
        </div>

        <div className="mt-4 grid gap-4 lg:grid-cols-3">
          {/* Services by category */}
          <Card className="p-5 lg:col-span-2">
            <h2 className="font-bold text-slate-900">Servicios por categoría</h2>
            <p className="text-sm text-slate-500">Distribución de la demanda</p>
            <div className="mt-4 h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={stats.byCategory} margin={{ left: -16, right: 8, top: 8 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#eef2f7" vertical={false} />
                  <XAxis dataKey="name" tickLine={false} axisLine={false} fontSize={11} stroke="#94a3b8" interval={0} angle={0} />
                  <YAxis tickLine={false} axisLine={false} fontSize={12} stroke="#94a3b8" />
                  <Tooltip
                    cursor={{ fill: "#f1f5f9" }}
                    formatter={(v: number) => [`${v} servicios`, ""]}
                    contentStyle={{ borderRadius: 12, border: "1px solid #e2e8f0", fontSize: 13 }}
                  />
                  <Bar dataKey="value" radius={[6, 6, 0, 0]}>
                    {stats.byCategory.map((_, i) => (
                      <Cell key={i} fill={BAR_COLORS[i % BAR_COLORS.length]} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </Card>

          {/* Recent activity */}
          <Card className="p-5">
            <h2 className="font-bold text-slate-900">Actividad reciente</h2>
            <div className="mt-4 space-y-3">
              {recent.map((s) => (
                <div key={s.id} className="flex items-center gap-3">
                  <span
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br ${CATEGORY_MAP[s.category].color} text-white`}
                  >
                    <span className="text-[10px] font-bold">
                      {CATEGORY_MAP[s.category].name.slice(0, 3)}
                    </span>
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold text-slate-800">{s.title}</p>
                    <p className="text-xs text-slate-400">{timeAgo(s.createdAt)}</p>
                  </div>
                  <span className="text-sm font-bold text-success-600">
                    {formatSoles(s.totalPrice ?? 0)}
                  </span>
                </div>
              ))}
            </div>
          </Card>
        </div>

        <p className="mt-6 text-center text-xs text-slate-400">
          Demo MVP · todas las cifras son simuladas con fines de presentación.
        </p>
      </main>
    </div>
  );
}
