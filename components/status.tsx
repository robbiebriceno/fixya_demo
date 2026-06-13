import * as React from "react";
import { Check } from "lucide-react";
import type { ServiceStatus } from "@/lib/types";
import { Badge } from "./ui";
import { cn } from "@/lib/utils";

export const STATUS_LABEL: Record<ServiceStatus, string> = {
  searching: "Buscando técnico",
  assigned: "Técnico asignado",
  quote_sent: "Consulta propuesta",
  on_the_way: "Técnico en camino",
  diagnosed: "Diagnóstico realizado",
  estimate_sent: "Presupuesto enviado",
  completed: "Trabajo completado",
  rated: "Calificado",
};

const STATUS_TONE: Record<
  ServiceStatus,
  "blue" | "green" | "amber" | "slate" | "violet"
> = {
  searching: "amber",
  assigned: "blue",
  quote_sent: "violet",
  on_the_way: "blue",
  diagnosed: "violet",
  estimate_sent: "amber",
  completed: "green",
  rated: "green",
};

export function StatusBadge({ status }: { status: ServiceStatus }) {
  return <Badge tone={STATUS_TONE[status]}>{STATUS_LABEL[status]}</Badge>;
}

// ordered milestones for the progress timeline
const STEPS: { key: ServiceStatus; label: string }[] = [
  { key: "assigned", label: "Asignado" },
  { key: "on_the_way", label: "En camino" },
  { key: "diagnosed", label: "Diagnóstico" },
  { key: "completed", label: "Completado" },
  { key: "rated", label: "Calificado" },
];

const ORDER: ServiceStatus[] = [
  "searching",
  "assigned",
  "quote_sent",
  "on_the_way",
  "diagnosed",
  "estimate_sent",
  "completed",
  "rated",
];

export function Timeline({ status }: { status: ServiceStatus }) {
  const currentIdx = ORDER.indexOf(status);
  return (
    <div className="flex items-center">
      {STEPS.map((step, i) => {
        const stepIdx = ORDER.indexOf(step.key);
        const done = currentIdx >= stepIdx;
        const active =
          currentIdx >= stepIdx &&
          (i === STEPS.length - 1 || currentIdx < ORDER.indexOf(STEPS[i + 1].key));
        return (
          <React.Fragment key={step.key}>
            <div className="flex flex-col items-center gap-1.5">
              <div
                className={cn(
                  "flex h-7 w-7 items-center justify-center rounded-full border-2 text-xs font-bold transition-colors",
                  done
                    ? "border-success-600 bg-success-600 text-white"
                    : "border-slate-300 bg-white text-slate-400",
                  active && "ring-4 ring-success-100",
                )}
              >
                {done ? <Check width={14} height={14} /> : i + 1}
              </div>
              <span
                className={cn(
                  "text-[10px] font-medium",
                  done ? "text-slate-700" : "text-slate-400",
                )}
              >
                {step.label}
              </span>
            </div>
            {i < STEPS.length - 1 && (
              <div
                className={cn(
                  "mx-1 h-0.5 flex-1 -translate-y-2 rounded transition-colors",
                  currentIdx > stepIdx ? "bg-success-600" : "bg-slate-200",
                )}
              />
            )}
          </React.Fragment>
        );
      })}
    </div>
  );
}
