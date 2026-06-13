import Link from "next/link";
import Image from "next/image";
import { ChevronRight, MapPin } from "lucide-react";
import type { Service } from "@/lib/types";
import { Card } from "./ui";
import { CategoryIcon } from "./icon";
import { StatusBadge } from "./status";
import { Stars } from "./stars";
import { CATEGORY_MAP } from "@/lib/categories";
import { formatSoles, timeAgo } from "@/lib/utils";

export function ServiceRow({
  service,
  href,
  perspective = "client",
}: {
  service: Service;
  href: string;
  perspective?: "client" | "tech";
}) {
  const cat = CATEGORY_MAP[service.category];
  const person = perspective === "client" ? service.technician : service.client;
  return (
    <Link href={href}>
      <Card className="flex items-center gap-4 p-4 transition-all hover:border-brand-200 hover:shadow-card-hover">
        <span
          className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${cat.color} text-white`}
        >
          <CategoryIcon name={cat.icon} className="h-6 w-6" />
        </span>
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <p className="truncate font-bold text-slate-900">{service.title}</p>
          </div>
          <div className="mt-0.5 flex items-center gap-1.5 text-xs text-slate-500">
            <MapPin width={12} height={12} />
            <span className="truncate">{service.address}</span>
            <span>·</span>
            <span>{timeAgo(service.createdAt)}</span>
          </div>
          <div className="mt-2 flex items-center gap-2">
            <StatusBadge status={service.status} />
            {service.review && <Stars value={service.review.rating} size={13} />}
          </div>
        </div>
        <div className="flex flex-col items-end gap-1 text-right">
          {service.totalPrice != null ? (
            <span className="font-bold text-slate-900">
              {formatSoles(service.totalPrice)}
            </span>
          ) : person ? (
            <Image
              src={person.avatar}
              alt={person.name}
              width={32}
              height={32}
              className="h-8 w-8 rounded-full object-cover"
              unoptimized
            />
          ) : null}
          <ChevronRight width={18} height={18} className="text-slate-300" />
        </div>
      </Card>
    </Link>
  );
}
