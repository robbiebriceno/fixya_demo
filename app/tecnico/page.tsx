"use client";

import Link from "next/link";
import { Wallet, Briefcase, Star, TrendingUp, MapPin, Clock } from "lucide-react";
import { AppHeader } from "@/components/app-header";
import { Button, Card } from "@/components/ui";
import { CategoryIcon } from "@/components/icon";
import { StatusBadge } from "@/components/status";
import { CATEGORY_MAP } from "@/lib/categories";
import { MOCK_SERVICES } from "@/lib/mock-data";
import { useStore } from "@/lib/store";
import { useHydrated } from "@/lib/use-hydrated";
import { timeAgo } from "@/lib/utils";
import type { Service } from "@/lib/types";

// Incoming "open" requests for the technician inbox (demo pool)
const INBOX = MOCK_SERVICES.slice(10, 16);
const ACTIVE = MOCK_SERVICES.slice(16, 18);

const STATS = [
  { icon: Wallet, label: "Ganancias del mes", value: "S/ 3,240", tone: "text-success-600 bg-success-50" },
  { icon: Briefcase, label: "Trabajos completados", value: "128", tone: "text-brand-600 bg-brand-50" },
  { icon: Star, label: "Calificación", value: "4.9", tone: "text-amber-600 bg-amber-50" },
  { icon: TrendingUp, label: "Tasa de aceptación", value: "94%", tone: "text-violet-600 bg-violet-50" },
];

export default function TechDashboard() {
  const hydrated = useHydrated();
  const live = useStore((s) => s.myServices);
  const liveActive = live.filter((s) => s.status !== "rated");

  return (
    <div className="min-h-screen bg-slate-50">
      <AppHeader role="tech" />
      <main className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
        <div>
          <p className="text-sm font-semibold text-emerald-600">Panel del técnico</p>
          <h1 className="mt-1 text-2xl font-extrabold tracking-tight text-slate-900">
            Hola, Roberto 👋
          </h1>
          <p className="text-slate-500">Tienes nuevas solicitudes esperando respuesta.</p>
        </div>

        {/* Stats */}
        <div className="mt-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
          {STATS.map((s) => (
            <Card key={s.label} className="p-4">
              <span className={`flex h-9 w-9 items-center justify-center rounded-lg ${s.tone}`}>
                <s.icon width={18} height={18} />
              </span>
              <p className="mt-3 text-2xl font-extrabold text-slate-900">{s.value}</p>
              <p className="text-xs font-medium text-slate-500">{s.label}</p>
            </Card>
          ))}
        </div>

        {/* Live requests from the demo client (if any) */}
        {hydrated && liveActive.length > 0 && (
          <section className="mt-9">
            <h2 className="mb-3 text-lg font-bold text-slate-900">
              Solicitudes en curso (demo en vivo)
            </h2>
            <div className="space-y-3">
              {liveActive.map((s) => (
                <InboxCard key={s.id} service={s} live />
              ))}
            </div>
          </section>
        )}

        {/* New requests */}
        <section className="mt-9">
          <div className="mb-3 flex items-center justify-between">
            <h2 className="text-lg font-bold text-slate-900">Nuevas solicitudes</h2>
            <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-xs font-bold text-emerald-700">
              {INBOX.length} cerca de ti
            </span>
          </div>
          <div className="grid gap-3 md:grid-cols-2">
            {INBOX.map((s) => (
              <InboxCard key={s.id} service={s} />
            ))}
          </div>
        </section>

        {/* Active services */}
        <section className="mt-9">
          <h2 className="mb-3 text-lg font-bold text-slate-900">Servicios activos</h2>
          <div className="space-y-3">
            {ACTIVE.map((s) => (
              <Link key={s.id} href={`/tecnico/servicio/${s.id}`}>
                <Card className="flex items-center gap-4 p-4 transition hover:shadow-card-hover">
                  <span
                    className={`flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br ${CATEGORY_MAP[s.category].color} text-white`}
                  >
                    <CategoryIcon name={CATEGORY_MAP[s.category].icon} className="h-5 w-5" />
                  </span>
                  <div className="flex-1">
                    <p className="font-bold text-slate-900">{s.title}</p>
                    <p className="text-xs text-slate-500">{s.client.name} · {s.address}</p>
                  </div>
                  <StatusBadge status="on_the_way" />
                </Card>
              </Link>
            ))}
          </div>
        </section>

        <div className="mt-6 text-center">
          <Link href="/tecnico/historial">
            <Button variant="outline">Ver historial completo</Button>
          </Link>
        </div>
      </main>
    </div>
  );
}

function InboxCard({ service, live }: { service: Service; live?: boolean }) {
  const cat = CATEGORY_MAP[service.category];
  return (
    <Card className="p-4">
      <div className="flex items-start gap-3">
        <span
          className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${cat.color} text-white`}
        >
          <CategoryIcon name={cat.icon} className="h-5 w-5" />
        </span>
        <div className="min-w-0 flex-1">
          <div className="flex items-center justify-between gap-2">
            <p className="truncate font-bold text-slate-900">{service.title}</p>
            {live && <StatusBadge status={service.status} />}
          </div>
          <p className="mt-0.5 line-clamp-2 text-xs text-slate-500">
            {service.description}
          </p>
          <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-500">
            <span className="inline-flex items-center gap-1">
              <MapPin width={12} height={12} /> {service.address.split(",").pop()?.trim()}
            </span>
            <span className="inline-flex items-center gap-1">
              <Clock width={12} height={12} /> {timeAgo(service.createdAt)}
            </span>
            <span className="font-semibold text-emerald-600">{cat.name}</span>
          </div>
        </div>
      </div>
      <div className="mt-3 flex gap-2">
        <Link href={`/tecnico/servicio/${service.id}`} className="flex-1">
          <Button size="sm" variant="success" className="w-full">
            {live ? "Atender" : "Aceptar solicitud"}
          </Button>
        </Link>
        <Link href={`/tecnico/servicio/${service.id}`}>
          <Button size="sm" variant="outline">Ver</Button>
        </Link>
      </div>
    </Card>
  );
}
