"use client";

import { useEffect, useRef, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowLeft,
  BadgeCheck,
  Check,
  MapPin,
  Phone,
  Radar,
  Send,
  Star,
  X,
} from "lucide-react";
import { AppHeader } from "@/components/app-header";
import { Button, Card } from "@/components/ui";
import { CategoryIcon } from "@/components/icon";
import { StatusBadge, Timeline } from "@/components/status";
import { StarInput, Stars } from "@/components/stars";
import { CATEGORY_MAP } from "@/lib/categories";
import type { CategoryId, ChatMessage } from "@/lib/types";
import { useStore } from "@/lib/store";
import { useHydrated } from "@/lib/use-hydrated";
import { MOCK_SERVICES } from "@/lib/mock-data";
import { formatSoles, formatTime, cn } from "@/lib/utils";

const DEFAULT_CONSULTA: Record<CategoryId, number> = {
  electricidad: 40,
  plomeria: 30,
  electrodomesticos: 35,
  cerrajeria: 30,
  pintura: 30,
  carpinteria: 30,
};
const DEFAULT_REPAIR: Record<CategoryId, number> = {
  electricidad: 90,
  plomeria: 70,
  electrodomesticos: 120,
  cerrajeria: 60,
  pintura: 180,
  carpinteria: 110,
};

const ACKS = [
  "Entiendo, gracias por la información.",
  "Perfecto, lo tendré en cuenta.",
  "Anotado 👍 lo reviso apenas llegue.",
  "De acuerdo, cualquier detalle me avisas.",
];

export default function SolicitudDetailPage() {
  const { id } = useParams<{ id: string }>();
  const hydrated = useHydrated();

  const liveService = useStore((s) => s.myServices.find((x) => x.id === id));
  const service = liveService ?? MOCK_SERVICES.find((x) => x.id === id);
  const assignTechnician = useStore((s) => s.assignTechnician);
  const sendClientMessage = useStore((s) => s.sendClientMessage);
  const pushTechMessage = useStore((s) => s.pushTechMessage);
  const techSendConsulta = useStore((s) => s.techSendConsulta);
  const respondConsulta = useStore((s) => s.respondConsulta);
  const techDiagnose = useStore((s) => s.techDiagnose);
  const techSendEstimate = useStore((s) => s.techSendEstimate);
  const respondEstimate = useStore((s) => s.respondEstimate);
  const submitReview = useStore((s) => s.submitReview);

  const [typing, setTyping] = useState(false);
  const [draft, setDraft] = useState("");
  const scrollRef = useRef<HTMLDivElement>(null);

  const status = service?.status;

  // ---- Simulated technician orchestration ----
  useEffect(() => {
    if (!service) return;
    let t1: ReturnType<typeof setTimeout>;
    let t2: ReturnType<typeof setTimeout>;
    const cat = service.category;

    if (status === "searching") {
      t1 = setTimeout(() => assignTechnician(id), 2600);
    } else if (status === "assigned") {
      t1 = setTimeout(() => {
        setTyping(true);
        t2 = setTimeout(() => {
          setTyping(false);
          techSendConsulta(id, DEFAULT_CONSULTA[cat]);
        }, 1700);
      }, 1600);
    } else if (status === "on_the_way") {
      t1 = setTimeout(() => techDiagnose(id), 3400);
    } else if (status === "diagnosed") {
      t1 = setTimeout(() => {
        setTyping(true);
        t2 = setTimeout(() => {
          setTyping(false);
          techSendEstimate(id, DEFAULT_REPAIR[cat]);
        }, 1800);
      }, 1700);
    }
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      setTyping(false);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [status, id]);

  // auto-scroll chat
  useEffect(() => {
    scrollRef.current?.scrollTo({
      top: scrollRef.current.scrollHeight,
      behavior: "smooth",
    });
  }, [service?.messages.length, typing]);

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
          <p className="text-lg font-bold text-slate-900">Solicitud no encontrada</p>
          <p className="mt-1 text-slate-500">
            Es posible que se haya reiniciado la demo.
          </p>
          <Link href="/cliente">
            <Button className="mt-5">Volver al inicio</Button>
          </Link>
        </div>
      </Shell>
    );
  }

  const cat = CATEGORY_MAP[service.category];
  const tech = service.technician;

  const send = () => {
    const text = draft.trim();
    if (!text) return;
    setDraft("");
    sendClientMessage(id, text);
    // light contextual auto-reply (not during proposal-pending stages)
    if (status !== "quote_sent" && status !== "estimate_sent" && status !== "rated") {
      setTyping(true);
      setTimeout(() => {
        setTyping(false);
        pushTechMessage(id, ACKS[Math.floor(Math.random() * ACKS.length)]);
      }, 1400);
    }
  };

  return (
    <Shell>
      <main className="mx-auto max-w-2xl px-4 py-6 sm:px-6">
        <Link
          href="/cliente"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-500 hover:text-slate-900"
        >
          <ArrowLeft width={16} height={16} /> Mis solicitudes
        </Link>

        {/* Header */}
        <div className="mt-4 flex items-start gap-3">
          <span
            className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${cat.color} text-white`}
          >
            <CategoryIcon name={cat.icon} className="h-6 w-6" />
          </span>
          <div className="flex-1">
            <div className="flex items-center gap-2">
              <h1 className="text-xl font-extrabold tracking-tight text-slate-900">
                {service.title}
              </h1>
            </div>
            <p className="mt-0.5 flex items-center gap-1.5 text-sm text-slate-500">
              <MapPin width={13} height={13} /> {service.address}
            </p>
          </div>
          <StatusBadge status={service.status} />
        </div>

        {service.photos.length > 0 && (
          <div className="mt-4 flex gap-2 overflow-x-auto">
            {service.photos.map((p, i) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                key={i}
                src={p}
                alt=""
                className="h-24 w-24 shrink-0 rounded-xl object-cover ring-1 ring-slate-200"
              />
            ))}
          </div>
        )}

        {/* Searching state */}
        {status === "searching" && <SearchingCard category={service.category} />}

        {/* Technician + timeline */}
        {tech && (
          <>
            <Card className="mt-4 p-5">
              <p className="mb-3 text-xs font-bold uppercase tracking-wide text-success-600">
                ✓ Técnico encontrado cerca de ti
              </p>
              <div className="flex items-center gap-4">
                <div className="relative">
                  <Image
                    src={tech.avatar}
                    alt={tech.name}
                    width={56}
                    height={56}
                    className="h-14 w-14 rounded-full object-cover ring-2 ring-white"
                    unoptimized
                  />
                  {tech.verified && (
                    <BadgeCheck
                      width={18}
                      height={18}
                      className="absolute -bottom-0.5 -right-0.5 rounded-full bg-white fill-brand-500 text-white"
                    />
                  )}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="font-bold text-slate-900">{tech.name}</p>
                  <p className="text-sm font-medium text-brand-600">
                    {tech.specialtyLabel}
                  </p>
                  <div className="mt-0.5 flex items-center gap-1 text-sm text-slate-500">
                    <Star width={13} height={13} className="fill-amber-400 text-amber-400" />
                    <span className="font-semibold text-slate-700">{tech.rating}</span>
                    <span>· {tech.jobs} trabajos · a {tech.distanceKm} km</span>
                  </div>
                </div>
                <button className="flex h-10 w-10 items-center justify-center rounded-full bg-success-50 text-success-600 transition hover:bg-success-100">
                  <Phone width={18} height={18} />
                </button>
              </div>
              <div className="mt-5 border-t border-slate-100 pt-4">
                <Timeline status={service.status} />
              </div>
            </Card>

            {/* Price summary once estimate exists */}
            {service.totalPrice != null && service.repairPrice != null && (
              <Card className="mt-4 overflow-hidden">
                <div className="bg-slate-50 px-5 py-3 text-sm font-bold text-slate-700">
                  Resumen del servicio
                </div>
                <div className="space-y-2.5 px-5 py-4 text-sm">
                  <PriceRow label="Consulta a domicilio" value={service.consultaPrice ?? 0} />
                  <PriceRow label="Reparación" value={service.repairPrice} />
                  <div className="flex items-center justify-between border-t border-dashed border-slate-200 pt-3 text-base font-extrabold">
                    <span>Total</span>
                    <span className="text-brand-600">
                      {formatSoles(service.totalPrice)}
                    </span>
                  </div>
                  <p className="mt-1 rounded-lg bg-brand-50 px-3 py-2 text-xs font-medium text-brand-700">
                    ✓ La consulta ya está incluida dentro del precio final.
                  </p>
                </div>
              </Card>
            )}

            {/* Chat */}
            <Card className="mt-4 flex flex-col overflow-hidden">
              <div className="border-b border-slate-100 px-4 py-2.5 text-sm font-bold text-slate-700">
                Chat con {tech.name.split(" ")[0]}
              </div>
              <div
                ref={scrollRef}
                className="chat-scroll flex max-h-[420px] min-h-[200px] flex-col gap-3 overflow-y-auto bg-slate-50/60 px-4 py-4"
              >
                {service.messages.map((m) => (
                  <Bubble
                    key={m.id}
                    msg={m}
                    techAvatar={tech.avatar}
                    onAcceptConsulta={() => respondConsulta(id, true)}
                    onRejectConsulta={() => respondConsulta(id, false)}
                    onApproveEstimate={() => respondEstimate(id, true)}
                    onRejectEstimate={() => respondEstimate(id, false)}
                  />
                ))}
                {typing && <TypingBubble avatar={tech.avatar} />}
              </div>

              {/* Input */}
              {service.status !== "rated" && (
                <div className="flex items-center gap-2 border-t border-slate-100 p-3">
                  <input
                    value={draft}
                    onChange={(e) => setDraft(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && send()}
                    placeholder="Escribe un mensaje…"
                    className="h-11 flex-1 rounded-xl border border-slate-200 bg-slate-50 px-4 text-sm focus:border-brand-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-500/20"
                  />
                  <Button size="md" className="px-3" onClick={send} disabled={!draft.trim()}>
                    <Send width={18} height={18} />
                  </Button>
                </div>
              )}
            </Card>

            {/* Rating panel */}
            {status === "completed" && (
              <RatingPanel onSubmit={(r, c) => submitReview(id, r, c)} />
            )}

            {status === "rated" && service.review && (
              <Card className="mt-4 p-5 text-center">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-success-100 text-success-600">
                  <Check width={26} height={26} />
                </div>
                <p className="mt-3 font-bold text-slate-900">¡Servicio finalizado!</p>
                <p className="text-sm text-slate-500">Gracias por usar FixYa.</p>
                <div className="mt-4 flex flex-col items-center gap-2 rounded-xl bg-slate-50 p-4">
                  <Stars value={service.review.rating} size={22} />
                  <p className="text-sm italic text-slate-600">
                    “{service.review.comment}”
                  </p>
                </div>
              </Card>
            )}
          </>
        )}
      </main>
    </Shell>
  );
}

function Shell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-slate-50">
      <AppHeader role="client" />
      {children}
    </div>
  );
}

function PriceRow({ label, value }: { label: string; value: number }) {
  return (
    <div className="flex items-center justify-between text-slate-600">
      <span>{label}</span>
      <span className="font-semibold text-slate-900">{formatSoles(value)}</span>
    </div>
  );
}

function SearchingCard({ category }: { category: CategoryId }) {
  const cat = CATEGORY_MAP[category];
  return (
    <Card className="mt-4 flex flex-col items-center gap-3 px-6 py-10 text-center">
      <div className="relative flex h-20 w-20 items-center justify-center">
        <span className="absolute inline-flex h-20 w-20 animate-pulse-ring rounded-full bg-brand-400/40" />
        <span className="absolute inline-flex h-20 w-20 animate-pulse-ring rounded-full bg-brand-400/30 [animation-delay:0.6s]" />
        <span className="relative flex h-14 w-14 items-center justify-center rounded-full bg-brand-600 text-white">
          <Radar width={26} height={26} />
        </span>
      </div>
      <div>
        <p className="font-bold text-slate-900">Buscando técnico cerca de ti…</p>
        <p className="mt-1 text-sm text-slate-500">
          Conectando con especialistas en {cat.name.toLowerCase()}.
        </p>
      </div>
    </Card>
  );
}

function Bubble({
  msg,
  techAvatar,
  onAcceptConsulta,
  onRejectConsulta,
  onApproveEstimate,
  onRejectEstimate,
}: {
  msg: ChatMessage;
  techAvatar: string;
  onAcceptConsulta: () => void;
  onRejectConsulta: () => void;
  onApproveEstimate: () => void;
  onRejectEstimate: () => void;
}) {
  const isClient = msg.sender === "client";

  if (msg.proposal) {
    const p = msg.proposal;
    const isConsulta = p.type === "consulta";
    return (
      <div className="flex items-end gap-2">
        <Image
          src={techAvatar}
          alt=""
          width={28}
          height={28}
          className="h-7 w-7 rounded-full object-cover"
          unoptimized
        />
        <div className="max-w-[85%] rounded-2xl rounded-bl-md border border-brand-100 bg-white p-4 shadow-sm">
          <p className="text-xs font-bold uppercase tracking-wide text-brand-600">
            {isConsulta ? "Propuesta de consulta" : "Presupuesto del servicio"}
          </p>
          {isConsulta ? (
            <p className="mt-2 text-sm text-slate-700">
              Consulta técnica a domicilio:{" "}
              <span className="text-lg font-extrabold text-slate-900">
                {formatSoles(p.total)}
              </span>
            </p>
          ) : (
            <div className="mt-2 space-y-1.5 text-sm">
              <div className="flex justify-between text-slate-600">
                <span>Consulta</span>
                <span className="font-semibold text-slate-900">
                  {formatSoles(p.consulta ?? 0)}
                </span>
              </div>
              <div className="flex justify-between text-slate-600">
                <span>Reparación</span>
                <span className="font-semibold text-slate-900">
                  {formatSoles(p.reparacion ?? 0)}
                </span>
              </div>
              <div className="flex justify-between border-t border-dashed border-slate-200 pt-1.5 font-extrabold">
                <span>Total</span>
                <span className="text-brand-600">{formatSoles(p.total)}</span>
              </div>
              <p className="rounded-md bg-brand-50 px-2 py-1 text-[11px] text-brand-700">
                La consulta ya está incluida en el precio final.
              </p>
            </div>
          )}

          {p.status === "pending" ? (
            <div className="mt-3 flex gap-2">
              <Button
                size="sm"
                variant="success"
                className="flex-1"
                onClick={isConsulta ? onAcceptConsulta : onApproveEstimate}
              >
                <Check width={15} height={15} />
                {isConsulta ? "Aceptar" : "Aprobar servicio"}
              </Button>
              <Button
                size="sm"
                variant="danger"
                onClick={isConsulta ? onRejectConsulta : onRejectEstimate}
              >
                <X width={15} height={15} /> Rechazar
              </Button>
            </div>
          ) : (
            <div
              className={cn(
                "mt-3 inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-bold",
                p.status === "accepted"
                  ? "bg-success-50 text-success-700"
                  : "bg-red-50 text-red-600",
              )}
            >
              {p.status === "accepted" ? (
                <>
                  <Check width={13} height={13} />{" "}
                  {isConsulta ? "Consulta aceptada" : "Servicio aprobado"}
                </>
              ) : (
                <>
                  <X width={13} height={13} /> Rechazado
                </>
              )}
            </div>
          )}
          <p className="mt-1.5 text-right text-[10px] text-slate-400">
            {formatTime(msg.time)}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className={cn("flex items-end gap-2", isClient && "flex-row-reverse")}>
      {!isClient && (
        <Image
          src={techAvatar}
          alt=""
          width={28}
          height={28}
          className="h-7 w-7 rounded-full object-cover"
          unoptimized
        />
      )}
      <div
        className={cn(
          "max-w-[78%] rounded-2xl px-3.5 py-2 text-sm",
          isClient
            ? "rounded-br-md bg-brand-600 text-white"
            : "rounded-bl-md border border-slate-200 bg-white text-slate-700",
        )}
      >
        {msg.image && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={msg.image} alt="" className="mb-1.5 rounded-lg" />
        )}
        <p>{msg.text}</p>
        <p
          className={cn(
            "mt-0.5 text-right text-[10px]",
            isClient ? "text-brand-200" : "text-slate-400",
          )}
        >
          {formatTime(msg.time)}
        </p>
      </div>
    </div>
  );
}

function TypingBubble({ avatar }: { avatar: string }) {
  return (
    <div className="flex items-end gap-2">
      <Image
        src={avatar}
        alt=""
        width={28}
        height={28}
        className="h-7 w-7 rounded-full object-cover"
        unoptimized
      />
      <div className="flex gap-1 rounded-2xl rounded-bl-md border border-slate-200 bg-white px-4 py-3">
        {[0, 1, 2].map((i) => (
          <span
            key={i}
            className="h-2 w-2 animate-bounce rounded-full bg-slate-300"
            style={{ animationDelay: `${i * 0.15}s` }}
          />
        ))}
      </div>
    </div>
  );
}

function RatingPanel({
  onSubmit,
}: {
  onSubmit: (rating: number, comment: string) => void;
}) {
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState("");
  return (
    <Card className="mt-4 p-6 text-center">
      <p className="font-bold text-slate-900">¿Cómo estuvo el servicio?</p>
      <p className="mt-1 text-sm text-slate-500">
        Tu calificación ayuda a otros usuarios.
      </p>
      <div className="mt-4 flex justify-center">
        <StarInput value={rating} onChange={setRating} />
      </div>
      <textarea
        value={comment}
        onChange={(e) => setComment(e.target.value)}
        rows={3}
        placeholder="Cuéntanos tu experiencia (opcional)…"
        className="mt-4 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/30"
      />
      <Button
        className="mt-4 w-full"
        disabled={rating === 0}
        onClick={() => onSubmit(rating, comment.trim() || "Buen servicio.")}
      >
        Enviar calificación
      </Button>
    </Card>
  );
}
