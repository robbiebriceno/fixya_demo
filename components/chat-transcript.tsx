import Image from "next/image";
import { Check, X } from "lucide-react";
import type { ChatMessage } from "@/lib/types";
import { cn, formatSoles, formatTime } from "@/lib/utils";

/** Read-only chat transcript. `viewer` is whose bubbles align right. */
export function ChatTranscript({
  messages,
  techAvatar,
  clientAvatar,
  viewer = "tech",
}: {
  messages: ChatMessage[];
  techAvatar: string;
  clientAvatar: string;
  viewer?: "tech" | "client";
}) {
  return (
    <div className="chat-scroll flex max-h-[460px] flex-col gap-3 overflow-y-auto bg-slate-50/60 px-4 py-4">
      {messages.map((m) => {
        const isMine = m.sender === viewer;
        const avatar = m.sender === "tech" ? techAvatar : clientAvatar;

        if (m.proposal) {
          const p = m.proposal;
          const isConsulta = p.type === "consulta";
          return (
            <div key={m.id} className={cn("flex items-end gap-2", isMine && "flex-row-reverse")}>
              <Image src={avatar} alt="" width={26} height={26} className="h-6 w-6 rounded-full object-cover" unoptimized />
              <div className="max-w-[85%] rounded-2xl border border-brand-100 bg-white p-4 shadow-sm">
                <p className="text-xs font-bold uppercase tracking-wide text-brand-600">
                  {isConsulta ? "Propuesta de consulta" : "Presupuesto del servicio"}
                </p>
                {isConsulta ? (
                  <p className="mt-1.5 text-sm text-slate-700">
                    Consulta a domicilio:{" "}
                    <span className="font-extrabold text-slate-900">{formatSoles(p.total)}</span>
                  </p>
                ) : (
                  <div className="mt-1.5 space-y-1 text-sm">
                    <Row label="Consulta" value={p.consulta ?? 0} />
                    <Row label="Reparación" value={p.reparacion ?? 0} />
                    <div className="flex justify-between border-t border-dashed border-slate-200 pt-1 font-extrabold">
                      <span>Total</span>
                      <span className="text-brand-600">{formatSoles(p.total)}</span>
                    </div>
                  </div>
                )}
                <StatusChip status={p.status} consulta={isConsulta} />
              </div>
            </div>
          );
        }

        return (
          <div key={m.id} className={cn("flex items-end gap-2", isMine && "flex-row-reverse")}>
            <Image src={avatar} alt="" width={26} height={26} className="h-6 w-6 rounded-full object-cover" unoptimized />
            <div
              className={cn(
                "max-w-[78%] rounded-2xl px-3.5 py-2 text-sm",
                isMine
                  ? "rounded-br-md bg-brand-600 text-white"
                  : "rounded-bl-md border border-slate-200 bg-white text-slate-700",
              )}
            >
              <p>{m.text}</p>
              <p className={cn("mt-0.5 text-right text-[10px]", isMine ? "text-brand-200" : "text-slate-400")}>
                {formatTime(m.time)}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}

function Row({ label, value }: { label: string; value: number }) {
  return (
    <div className="flex justify-between text-slate-600">
      <span>{label}</span>
      <span className="font-semibold text-slate-900">{formatSoles(value)}</span>
    </div>
  );
}

function StatusChip({ status, consulta }: { status: string; consulta: boolean }) {
  if (status === "pending")
    return (
      <span className="mt-2 inline-flex rounded-full bg-amber-50 px-2.5 py-1 text-xs font-bold text-amber-700">
        Esperando respuesta…
      </span>
    );
  return (
    <span
      className={cn(
        "mt-2 inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-bold",
        status === "accepted" ? "bg-success-50 text-success-700" : "bg-red-50 text-red-600",
      )}
    >
      {status === "accepted" ? (
        <>
          <Check width={12} height={12} /> {consulta ? "Aceptada" : "Aprobado"}
        </>
      ) : (
        <>
          <X width={12} height={12} /> Rechazado
        </>
      )}
    </span>
  );
}
