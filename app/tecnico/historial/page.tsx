"use client";

import { History } from "lucide-react";
import { AppHeader } from "@/components/app-header";
import { Card } from "@/components/ui";
import { ServiceRow } from "@/components/service-row";
import { MOCK_SERVICES } from "@/lib/mock-data";
import { formatSoles } from "@/lib/utils";

const JOBS = MOCK_SERVICES.slice(20, 32);
const earnings = JOBS.reduce((s, x) => s + (x.totalPrice ?? 0), 0);
const avg =
  JOBS.reduce((s, x) => s + (x.review?.rating ?? 0), 0) / JOBS.length;

export default function TechHistoryPage() {
  return (
    <div className="min-h-screen bg-slate-50">
      <AppHeader role="tech" />
      <main className="mx-auto max-w-3xl px-4 py-8 sm:px-6">
        <div className="flex items-center gap-2">
          <History width={20} height={20} className="text-emerald-600" />
          <h1 className="text-2xl font-extrabold tracking-tight text-slate-900">
            Historial de trabajos
          </h1>
        </div>

        <div className="mt-5 grid grid-cols-3 gap-3">
          <Card className="p-4">
            <p className="text-2xl font-extrabold text-slate-900">{JOBS.length}</p>
            <p className="text-xs font-medium text-slate-500">Trabajos</p>
          </Card>
          <Card className="p-4">
            <p className="text-2xl font-extrabold text-success-600">
              {formatSoles(earnings)}
            </p>
            <p className="text-xs font-medium text-slate-500">Ganancias</p>
          </Card>
          <Card className="p-4">
            <p className="text-2xl font-extrabold text-amber-500">
              {(Math.round(avg * 10) / 10).toFixed(1)} ★
            </p>
            <p className="text-xs font-medium text-slate-500">Promedio</p>
          </Card>
        </div>

        <div className="mt-8 space-y-3">
          {JOBS.map((s) => (
            <ServiceRow
              key={s.id}
              service={s}
              href={`/tecnico/servicio/${s.id}`}
              perspective="tech"
            />
          ))}
        </div>

        <p className="mt-6 text-center text-xs text-slate-400">
          Datos de ejemplo con fines de demostración.
        </p>
      </main>
    </div>
  );
}
