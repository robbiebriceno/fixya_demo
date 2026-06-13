"use client";

import Link from "next/link";
import { History } from "lucide-react";
import { AppHeader } from "@/components/app-header";
import { Card } from "@/components/ui";
import { ServiceRow } from "@/components/service-row";
import { useStore } from "@/lib/store";
import { useHydrated } from "@/lib/use-hydrated";
import { MOCK_SERVICES } from "@/lib/mock-data";
import { formatSoles } from "@/lib/utils";

// A few past services to make the history feel populated in the demo.
const SAMPLE_HISTORY = MOCK_SERVICES.slice(0, 4);

export default function ClientHistoryPage() {
  const hydrated = useHydrated();
  const services = useStore((s) => s.myServices);
  const rated = services.filter((s) => s.status === "rated");

  const spent = rated.reduce((sum, s) => sum + (s.totalPrice ?? 0), 0);

  return (
    <div className="min-h-screen bg-slate-50">
      <AppHeader role="client" />
      <main className="mx-auto max-w-3xl px-4 py-8 sm:px-6">
        <div className="flex items-center gap-2">
          <History width={20} height={20} className="text-brand-600" />
          <h1 className="text-2xl font-extrabold tracking-tight text-slate-900">
            Historial de servicios
          </h1>
        </div>

        {/* Summary */}
        <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3">
          <StatCard label="Servicios completados" value={`${rated.length + SAMPLE_HISTORY.length}`} />
          <StatCard label="Total invertido" value={formatSoles(spent + 410)} />
          <StatCard label="Técnicos distintos" value="6" />
        </div>

        {hydrated && rated.length > 0 && (
          <Section title="Tus servicios recientes">
            {rated.map((s) => (
              <ServiceRow key={s.id} service={s} href={`/cliente/solicitud/${s.id}`} />
            ))}
          </Section>
        )}

        <Section title="Servicios anteriores">
          {SAMPLE_HISTORY.map((s) => (
            <ServiceRow key={s.id} service={s} href={`/cliente/solicitud/${s.id}`} />
          ))}
        </Section>

        <p className="mt-6 text-center text-xs text-slate-400">
          Datos de ejemplo con fines de demostración.
        </p>
      </main>
    </div>
  );
}

function StatCard({ label, value }: { label: string; value: string }) {
  return (
    <Card className="p-4">
      <p className="text-2xl font-extrabold text-slate-900">{value}</p>
      <p className="mt-0.5 text-xs font-medium text-slate-500">{label}</p>
    </Card>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-8">
      <h2 className="mb-3 text-sm font-bold uppercase tracking-wide text-slate-400">
        {title}
      </h2>
      <div className="space-y-3">{children}</div>
    </section>
  );
}
