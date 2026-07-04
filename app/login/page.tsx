"use client";

import { Suspense, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { User, Wrench, BarChart3, Mail, Upload, CheckCircle2, ShieldCheck } from "lucide-react";
import { Logo } from "@/components/logo";
import { Button, Card, Input, Label } from "@/components/ui";
import { useStore } from "@/lib/store";
import type { Role } from "@/lib/store";

const ROLES: {
  id: Exclude<Role, null>;
  label: string;
  desc: string;
  icon: typeof User;
  href: string;
  tone: string;
}[] = [
  {
    id: "client",
    label: "Soy cliente",
    desc: "Necesito reparar algo en mi hogar",
    icon: User,
    href: "/cliente",
    tone: "from-brand-500 to-brand-700",
  },
  {
    id: "tech",
    label: "Soy técnico",
    desc: "Quiero recibir solicitudes de trabajo",
    icon: Wrench,
    href: "/tecnico",
    tone: "from-emerald-500 to-teal-600",
  },
  {
    id: "admin",
    label: "Panel admin",
    desc: "Métricas del negocio (demo inversionistas)",
    icon: BarChart3,
    href: "/admin",
    tone: "from-slate-600 to-slate-800",
  },
];

function LoginInner() {
  const router = useRouter();
  const params = useSearchParams();
  const login = useStore((s) => s.login);
  const preselect = params.get("role");
  const [email, setEmail] = useState("demo@fixya.app");

  const go = (role: Exclude<Role, null>, href: string) => {
    login(role);
    router.push(href);
  };

  return (
    <div className="flex min-h-screen flex-col bg-slate-50">
      <div className="mx-auto flex w-full max-w-5xl items-center justify-between px-6 py-6">
        <Logo />
        <Link href="/" className="text-sm font-semibold text-slate-500 hover:text-slate-900">
          ← Volver al inicio
        </Link>
      </div>

      <div className="mx-auto flex w-full max-w-5xl flex-1 flex-col items-center justify-center px-6 py-10">
        <div className="text-center">
          <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">
            Bienvenido a FixYa
          </h1>
          <p className="mt-2 text-slate-500">
            Elige cómo quieres explorar la demo.
          </p>
        </div>

        <div className="mt-10 grid w-full gap-5 md:grid-cols-3">
          {ROLES.map((r) => (
            <Card
              key={r.id}
              className={`p-6 transition-all hover:-translate-y-1 hover:shadow-card-hover ${
                preselect === r.id ? "ring-2 ring-brand-500" : ""
              }`}
            >
              <span
                className={`flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br ${r.tone} text-white shadow-sm`}
              >
                <r.icon width={22} height={22} />
              </span>
              <h3 className="mt-4 text-lg font-bold text-slate-900">{r.label}</h3>
              <p className="mt-1 text-sm text-slate-500">{r.desc}</p>
              <Button
                className="mt-5 w-full"
                variant={r.id === "client" ? "primary" : "outline"}
                onClick={() => go(r.id, r.href)}
              >
                Entrar
              </Button>
            </Card>
          ))}
        </div>

        {preselect === "tech" && <TechDocs onSubmit={() => go("tech", "/tecnico")} />}

        {/* Cosmetic auth block */}
        <Card className="mt-8 w-full max-w-md p-6">
          <p className="text-center text-xs font-semibold uppercase tracking-wide text-slate-400">
            O ingresa con tu cuenta
          </p>
          <button
            onClick={() => go("client", "/cliente")}
            className="mt-4 flex w-full items-center justify-center gap-3 rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
          >
            <GoogleIcon /> Continuar con Google
          </button>
          <div className="my-4 flex items-center gap-3 text-xs text-slate-400">
            <span className="h-px flex-1 bg-slate-200" /> o <span className="h-px flex-1 bg-slate-200" />
          </div>
          <div className="space-y-3">
            <div>
              <Label htmlFor="email">Correo electrónico</Label>
              <Input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
            <Button className="w-full" onClick={() => go("client", "/cliente")}>
              <Mail width={16} height={16} /> Ingresar con correo
            </Button>
          </div>
        </Card>
      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={null}>
      <LoginInner />
    </Suspense>
  );
}

const REQUIRED_DOCS = [
  "Documento de identidad (DNI)",
  "Certificado técnico / oficio",
];

// ponytail: cosmetic only — flips to a check on click, nothing is uploaded/stored.
function TechDocs({ onSubmit }: { onSubmit: () => void }) {
  const [done, setDone] = useState<boolean[]>([false, false, false]);
  return (
    <Card className="mt-8 w-full max-w-md p-6">
      <div className="flex items-center gap-2">
        <ShieldCheck width={18} height={18} className="text-emerald-600" />
        <p className="text-sm font-bold text-slate-900">Verificación de técnico</p>
      </div>
      <p className="mt-1 text-sm text-slate-500">
        Sube la documentación que certifica tus capacidades. Revisamos cada perfil
        antes de activarlo.
      </p>
      <div className="mt-4 space-y-2">
        {REQUIRED_DOCS.map((doc, i) => (
          <button
            key={doc}
            onClick={() => setDone((d) => d.map((v, j) => (j === i ? true : v)))}
            className="flex w-full items-center justify-between gap-3 rounded-xl border border-slate-200 px-3.5 py-3 text-left text-sm transition hover:bg-slate-50"
          >
            <span className="font-medium text-slate-700">{doc}</span>
            {done[i] ? (
              <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-600">
                <CheckCircle2 width={15} height={15} /> Cargado
              </span>
            ) : (
              <span className="inline-flex items-center gap-1 text-xs font-semibold text-brand-600">
                <Upload width={15} height={15} /> Subir
              </span>
            )}
          </button>
        ))}
      </div>
      <Button
        className="mt-4 w-full"
        variant="success"
        onClick={onSubmit}
      >
        Enviar y continuar
      </Button>
    </Card>
  );
}

function GoogleIcon() {
  return (
    <svg width={18} height={18} viewBox="0 0 24 24">
      <path
        fill="#4285F4"
        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1Z"
      />
      <path
        fill="#34A853"
        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84A11 11 0 0 0 12 23Z"
      />
      <path
        fill="#FBBC05"
        d="M5.84 14.1a6.6 6.6 0 0 1 0-4.2V7.06H2.18a11 11 0 0 0 0 9.88l3.66-2.84Z"
      />
      <path
        fill="#EA4335"
        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1A11 11 0 0 0 2.18 7.06l3.66 2.84C6.71 7.3 9.14 5.38 12 5.38Z"
      />
    </svg>
  );
}
