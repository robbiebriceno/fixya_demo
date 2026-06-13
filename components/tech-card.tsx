import Image from "next/image";
import { BadgeCheck, MapPin, Star } from "lucide-react";
import type { Technician } from "@/lib/types";
import { Card } from "./ui";

export function TechCard({ tech }: { tech: Technician }) {
  return (
    <Card className="overflow-hidden p-5 transition-all hover:-translate-y-1 hover:shadow-card-hover">
      <div className="flex items-center gap-4">
        <div className="relative">
          <Image
            src={tech.avatar}
            alt={tech.name}
            width={64}
            height={64}
            className="h-16 w-16 rounded-full object-cover ring-2 ring-white"
            unoptimized
          />
          {tech.verified && (
            <BadgeCheck
              width={20}
              height={20}
              className="absolute -bottom-0.5 -right-0.5 rounded-full bg-white fill-brand-500 text-white"
            />
          )}
        </div>
        <div className="min-w-0 flex-1">
          <p className="truncate font-bold text-slate-900">{tech.name}</p>
          <p className="text-sm font-medium text-brand-600">
            {tech.specialtyLabel}
          </p>
          <div className="mt-1 flex items-center gap-1 text-sm text-slate-500">
            <Star width={14} height={14} className="fill-amber-400 text-amber-400" />
            <span className="font-semibold text-slate-700">{tech.rating}</span>
            <span className="text-slate-400">({tech.reviews})</span>
          </div>
        </div>
      </div>
      <p className="mt-3 line-clamp-2 text-sm text-slate-500">{tech.bio}</p>
      <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3 text-xs text-slate-500">
        <span className="inline-flex items-center gap-1">
          <MapPin width={13} height={13} /> a {tech.distanceKm} km
        </span>
        <span>{tech.jobs} trabajos · {tech.yearsExp} años</span>
      </div>
    </Card>
  );
}
