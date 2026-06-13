"use client";

import { useParams } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, MapPin, Phone } from "lucide-react";
import { AppHeader } from "@/components/app-header";
import { Button, Card } from "@/components/ui";
import { CategoryIcon } from "@/components/icon";
import { StatusBadge, Timeline } from "@/components/status";
import { ChatTranscript } from "@/components/chat-transcript";
import { Stars } from "@/components/stars";
import { CATEGORY_MAP } from "@/lib/categories";
import { MOCK_SERVICES } from "@/lib/mock-data";
import { useStore } from "@/lib/store";
import { useHydrated } from "@/lib/use-hydrated";
import { formatSoles } from "@/lib/utils";

const TECH_AVATAR = "https://i.pravatar.cc/150?img=33";

export default function TechServiceDetail() {
  const { id } = useParams<{ id: string }>();
  const hydrated = useHydrated();
  const live = useStore((s) => s.myServices.find((x) => x.id === id));
  const service = live ?? MOCK_SERVICES.find((x) => x.id === id);

  if (!hydrated) {
    return (
      <Shell>
        <div className="mx-auto mt-20 h-40 max-w-2xl animate-pulse rounded-2xl bg-slate-100" />
      </Shell>
    );
  }

  if (!service) {
    return (
      <Shell>
        <div className="mx-auto mt-24 max-w-md text-center">
          <p className="text-lg font-bold text-slate-900">Servicio no encontrado</p>
          <Link href="/tecnico">
            <Button className="mt-4">Volver al panel</Button>
          </Link>
        </div>
      </Shell>
    );
  }

  const cat = CATEGORY_MAP[service.category];
  const techAvatar = service.technician?.avatar ?? TECH_AVATAR;

  return (
    <Shell>
      <main className="mx-auto max-w-2xl px-4 py-6 sm:px-6">
        <Link
          href="/tecnico"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-500 hover:text-slate-900"
        >
          <ArrowLeft width={16} height={16} /> Panel del técnico
        </Link>

        <div className="mt-4 flex items-start gap-3">
          <span
            className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${cat.color} text-white`}
          >
            <CategoryIcon name={cat.icon} className="h-6 w-6" />
          </span>
          <div className="flex-1">
            <h1 className="text-xl font-extrabold tracking-tight text-slate-900">{service.title}</h1>
            <p className="mt-0.5 flex items-center gap-1.5 text-sm text-slate-500">
              <MapPin width={13} height={13} /> {service.address}
            </p>
          </div>
          <StatusBadge status={service.status} />
        </div>

        <p className="mt-3 rounded-xl bg-white p-4 text-sm text-slate-600 ring-1 ring-slate-200">
          {service.description}
        </p>

        {service.photos.length > 0 && (
          <div className="mt-3 flex gap-2 overflow-x-auto">
            {service.photos.map((p, i) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img key={i} src={p} alt="" className="h-24 w-24 shrink-0 rounded-xl object-cover ring-1 ring-slate-200" />
            ))}
          </div>
        )}

        {/* Client card */}
        <Card className="mt-4 flex items-center gap-3 p-4">
          <Image
            src={service.client.avatar}
            alt=""
            width={48}
            height={48}
            className="h-12 w-12 rounded-full object-cover"
            unoptimized
          />
          <div className="flex-1">
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">Cliente</p>
            <p className="font-bold text-slate-900">{service.client.name}</p>
          </div>
          <button className="flex h-10 w-10 items-center justify-center rounded-full bg-success-50 text-success-600 hover:bg-success-100">
            <Phone width={18} height={18} />
          </button>
        </Card>

        <Card className="mt-4 p-5">
          <Timeline status={service.status} />
        </Card>

        {service.totalPrice != null && (
          <Card className="mt-4 p-5">
            <p className="mb-2 text-sm font-bold text-slate-700">Detalle de cobro</p>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between text-slate-600">
                <span>Consulta</span>
                <span className="font-semibold text-slate-900">{formatSoles(service.consultaPrice ?? 0)}</span>
              </div>
              <div className="flex justify-between text-slate-600">
                <span>Reparación</span>
                <span className="font-semibold text-slate-900">{formatSoles(service.repairPrice ?? 0)}</span>
              </div>
              <div className="flex justify-between border-t border-dashed border-slate-200 pt-2 font-extrabold">
                <span>Total cobrado</span>
                <span className="text-success-600">{formatSoles(service.totalPrice)}</span>
              </div>
            </div>
          </Card>
        )}

        {service.messages.length > 0 && (
          <Card className="mt-4 overflow-hidden">
            <div className="border-b border-slate-100 px-4 py-2.5 text-sm font-bold text-slate-700">
              Conversación con {service.client.name.split(" ")[0]}
            </div>
            <ChatTranscript
              messages={service.messages}
              techAvatar={techAvatar}
              clientAvatar={service.client.avatar}
              viewer="tech"
            />
          </Card>
        )}

        {service.review && (
          <Card className="mt-4 p-5">
            <p className="mb-2 text-sm font-bold text-slate-700">Calificación del cliente</p>
            <Stars value={service.review.rating} size={20} />
            <p className="mt-2 text-sm italic text-slate-600">“{service.review.comment}”</p>
          </Card>
        )}
      </main>
    </Shell>
  );
}

function Shell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-slate-50">
      <AppHeader role="tech" />
      {children}
    </div>
  );
}
