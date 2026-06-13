"use client";

import Link from "next/link";
import { Plus, ArrowRight, Sparkles, ClipboardList, History } from "lucide-react";
import { AppHeader } from "@/components/app-header";
import { Button, Card } from "@/components/ui";
import { CategoryIcon } from "@/components/icon";
import { ServiceRow } from "@/components/service-row";
import { CATEGORIES } from "@/lib/categories";
import { useStore } from "@/lib/store";
import { useHydrated } from "@/lib/use-hydrated";

export default function ClientDashboard() {
  const hydrated = useHydrated();
  const services = useStore((s) => s.myServices);
  const user = useStore((s) => s.currentUser);

  const active = services.filter((s) => s.status !== "rated");
  const history = services.filter((s) => s.status === "rated");

  return (
    <div className="min-h-screen bg-slate-50">
      <AppHeader role="client" />
      <main className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
        {/* Greeting */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-sm font-semibold text-brand-600">
              Hola, {user.name.split(" ")[0]} 👋
            </p>
            <h1 className="mt-1 text-2xl font-extrabold tracking-tight text-slate-900">
              ¿Qué necesitas reparar hoy?
            </h1>
          </div>
          <Link href="/cliente/nueva">
            <Button>
              <Plus width={18} height={18} /> Nueva solicitud
            </Button>
          </Link>
        </div>

        {/* Quick categories */}
        <div className="mt-6 grid grid-cols-3 gap-3 sm:grid-cols-6">
          {CATEGORIES.map((c) => (
            <Link key={c.id} href={`/cliente/nueva?cat=${c.id}`}>
              <Card className="flex flex-col items-center gap-2 p-3 text-center transition-all hover:-translate-y-0.5 hover:shadow-card-hover">
                <span
                  className={`flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br ${c.color} text-white`}
                >
                  <CategoryIcon name={c.icon} className="h-5 w-5" />
                </span>
                <span className="text-[11px] font-semibold leading-tight text-slate-700">
                  {c.name}
                </span>
              </Card>
            </Link>
          ))}
        </div>

        {/* Active requests */}
        <section className="mt-10">
          <div className="mb-3 flex items-center gap-2">
            <ClipboardList width={18} height={18} className="text-brand-600" />
            <h2 className="text-lg font-bold text-slate-900">Solicitudes activas</h2>
            {hydrated && active.length > 0 && (
              <span className="rounded-full bg-brand-100 px-2 py-0.5 text-xs font-bold text-brand-700">
                {active.length}
              </span>
            )}
          </div>

          {!hydrated ? (
            <Skeleton />
          ) : active.length === 0 ? (
            <EmptyActive />
          ) : (
            <div className="space-y-3">
              {active.map((s) => (
                <ServiceRow
                  key={s.id}
                  service={s}
                  href={`/cliente/solicitud/${s.id}`}
                />
              ))}
            </div>
          )}
        </section>

        {/* History */}
        {hydrated && history.length > 0 && (
          <section className="mt-10">
            <div className="mb-3 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <History width={18} height={18} className="text-slate-500" />
                <h2 className="text-lg font-bold text-slate-900">Historial reciente</h2>
              </div>
              <Link
                href="/cliente/historial"
                className="text-sm font-semibold text-brand-600 hover:text-brand-700"
              >
                Ver todo
              </Link>
            </div>
            <div className="space-y-3">
              {history.slice(0, 3).map((s) => (
                <ServiceRow
                  key={s.id}
                  service={s}
                  href={`/cliente/solicitud/${s.id}`}
                />
              ))}
            </div>
          </section>
        )}
      </main>
    </div>
  );
}

function EmptyActive() {
  return (
    <Card className="flex flex-col items-center gap-3 px-6 py-12 text-center">
      <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-50 text-brand-500">
        <Sparkles width={26} height={26} />
      </span>
      <div>
        <p className="font-bold text-slate-900">Aún no tienes solicitudes activas</p>
        <p className="mt-1 text-sm text-slate-500">
          Crea tu primera solicitud y te conectamos con un técnico al instante.
        </p>
      </div>
      <Link href="/cliente/nueva">
        <Button className="mt-1">
          Solicitar ayuda <ArrowRight width={16} height={16} />
        </Button>
      </Link>
    </Card>
  );
}

function Skeleton() {
  return (
    <div className="space-y-3">
      {[0, 1].map((i) => (
        <div key={i} className="h-20 animate-pulse rounded-2xl bg-slate-100" />
      ))}
    </div>
  );
}
