"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { LayoutGrid, LogOut, RefreshCw } from "lucide-react";
import { Logo } from "./logo";
import { useStore } from "@/lib/store";
import { cn } from "@/lib/utils";

const NAV: Record<string, { href: string; label: string }[]> = {
  client: [
    { href: "/cliente", label: "Inicio" },
    { href: "/cliente/nueva", label: "Nueva solicitud" },
    { href: "/cliente/historial", label: "Historial" },
  ],
  tech: [
    { href: "/tecnico", label: "Solicitudes" },
    { href: "/tecnico/historial", label: "Historial" },
  ],
  admin: [{ href: "/admin", label: "Panel" }],
};

export function AppHeader({ role }: { role: "client" | "tech" | "admin" }) {
  const pathname = usePathname();
  const router = useRouter();
  const currentUser = useStore((s) => s.currentUser);
  const links = NAV[role];

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/70 bg-white/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <div className="flex items-center gap-8">
          <Logo />
          <nav className="hidden items-center gap-1 md:flex">
            {links.map((l) => {
              const active =
                pathname === l.href ||
                (l.href !== `/${role === "client" ? "cliente" : role}` &&
                  pathname.startsWith(l.href));
              return (
                <Link
                  key={l.href}
                  href={l.href}
                  className={cn(
                    "rounded-lg px-3 py-2 text-sm font-semibold transition-colors",
                    active
                      ? "bg-brand-50 text-brand-700"
                      : "text-slate-600 hover:bg-slate-100",
                  )}
                >
                  {l.label}
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="flex items-center gap-2">
          <Link
            href="/login"
            className="hidden items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium text-slate-500 hover:bg-slate-100 sm:inline-flex"
            title="Cambiar vista"
          >
            <RefreshCw width={15} height={15} /> Cambiar vista
          </Link>
          <div className="flex items-center gap-2 rounded-full border border-slate-200 py-1 pl-1 pr-3">
            <Image
              src={
                role === "tech"
                  ? "https://i.pravatar.cc/150?img=33"
                  : role === "admin"
                    ? "https://i.pravatar.cc/150?img=51"
                    : currentUser.avatar
              }
              alt="avatar"
              width={28}
              height={28}
              className="h-7 w-7 rounded-full object-cover"
              unoptimized
            />
            <span className="hidden text-sm font-semibold text-slate-700 sm:inline">
              {role === "tech"
                ? "Técnico"
                : role === "admin"
                  ? "Admin"
                  : "Cliente"}
            </span>
          </div>
        </div>
      </div>
    </header>
  );
}
