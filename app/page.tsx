import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  ShieldCheck,
  Clock,
  Wallet,
  Search,
  MessageSquare,
  Wrench,
  Star,
  CheckCircle2,
} from "lucide-react";
import { Logo } from "@/components/logo";
import { Button, Card, Badge } from "@/components/ui";
import { CategoryIcon } from "@/components/icon";
import { Stars } from "@/components/stars";
import { TechCard } from "@/components/tech-card";
import { CATEGORIES } from "@/lib/categories";
import { FEATURED_TECHS, TESTIMONIALS, adminStats } from "@/lib/mock-data";

const HOW = [
  {
    icon: Search,
    title: "Cuéntanos tu problema",
    desc: "Elige la categoría, describe el problema y envía fotos. Toma menos de un minuto.",
  },
  {
    icon: MessageSquare,
    title: "Conecta con un técnico",
    desc: "Te asignamos al mejor técnico cercano. Conversa y acuerda la consulta inicial.",
  },
  {
    icon: Wrench,
    title: "Repara y califica",
    desc: "El técnico diagnostica, propone un precio final y completa el trabajo. Tú calificas.",
  },
];

export default function LandingPage() {
  const stats = adminStats();
  return (
    <div className="min-h-screen bg-white">
      {/* Nav */}
      <header className="sticky top-0 z-40 border-b border-slate-200/60 bg-white/85 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
          <Logo />
          <nav className="hidden items-center gap-7 text-sm font-semibold text-slate-600 md:flex">
            <a href="#como-funciona" className="hover:text-slate-900">Cómo funciona</a>
            <a href="#categorias" className="hover:text-slate-900">Categorías</a>
            <a href="#tecnicos" className="hover:text-slate-900">Técnicos</a>
            <Link href="/admin" className="hover:text-slate-900">Para inversionistas</Link>
          </nav>
          <div className="flex items-center gap-2">
            <Link href="/login" className="hidden sm:block">
              <Button variant="ghost" size="sm">Ingresar</Button>
            </Link>
            <Link href="/cliente/nueva">
              <Button size="sm">Solicitar servicio</Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-brand-700 via-brand-600 to-brand-800 text-white">
        <div className="hero-grid absolute inset-0" />
        <div className="relative mx-auto grid max-w-6xl gap-12 px-4 py-20 sm:px-6 lg:grid-cols-2 lg:py-28">
          <div className="flex flex-col justify-center">
            <Badge tone="blue" className="w-fit bg-white/15 text-white ring-white/25">
              <ShieldCheck width={13} height={13} /> Técnicos verificados
            </Badge>
            <h1 className="mt-5 text-4xl font-extrabold leading-[1.1] tracking-tight sm:text-5xl lg:text-6xl">
              Reparaciones del hogar{" "}
              <span className="text-brand-200">en minutos</span>
            </h1>
            <p className="mt-5 max-w-md text-lg text-brand-100">
              Encuentra técnicos confiables cerca de ti. Electricidad, plomería,
              cerrajería y más — sin llamadas eternas ni precios sorpresa.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href="/cliente/nueva">
                <Button variant="white" size="lg" className="w-full sm:w-auto">
                  Solicitar servicio <ArrowRight width={18} height={18} />
                </Button>
              </Link>
              <Link href="/login?role=tech">
                <Button
                  size="lg"
                  className="w-full border border-white/30 bg-white/10 text-white hover:bg-white/20 sm:w-auto"
                >
                  Registrarse como técnico
                </Button>
              </Link>
            </div>
            <div className="mt-10 flex flex-wrap gap-x-8 gap-y-3 text-sm">
              <Stat value={`${(stats.totalClients / 1000).toFixed(1)}k+`} label="clientes" />
              <Stat value={`${stats.totalTechnicians}+`} label="técnicos" />
              <Stat value={`${(stats.completed / 1000).toFixed(1)}k`} label="servicios" />
              <Stat value={stats.avgRating.toString()} label="★ promedio" />
            </div>
          </div>

          {/* Hero card mock */}
          <div className="relative flex items-center justify-center">
            <div className="absolute -right-6 top-6 hidden w-64 rotate-3 lg:block">
              <Card className="p-4 shadow-card-hover">
                <div className="flex items-center gap-3">
                  <Image
                    src={FEATURED_TECHS[0].avatar}
                    alt=""
                    width={44}
                    height={44}
                    className="h-11 w-11 rounded-full"
                    unoptimized
                  />
                  <div>
                    <p className="text-sm font-bold text-slate-900">{FEATURED_TECHS[0].name}</p>
                    <p className="text-xs text-brand-600">{FEATURED_TECHS[0].specialtyLabel}</p>
                  </div>
                </div>
                <div className="mt-3 rounded-lg bg-success-50 px-3 py-2 text-xs font-semibold text-success-700">
                  ✓ Técnico en camino — llega en 22 min
                </div>
              </Card>
            </div>
            <Card className="w-full max-w-sm p-6 text-slate-900 shadow-card-hover">
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                Solicitud #4821
              </p>
              <h3 className="mt-1 text-lg font-bold">Fuga debajo del lavadero</h3>
              <div className="mt-3 flex items-center gap-2">
                <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-sky-400 to-blue-600 text-white">
                  <CategoryIcon name="Droplets" className="h-5 w-5" />
                </span>
                <span className="text-sm font-medium text-slate-600">Plomería · Miraflores</span>
              </div>
              <div className="mt-5 space-y-3 border-t border-slate-100 pt-4 text-sm">
                <Row label="Consulta a domicilio" value="S/ 30" />
                <Row label="Reparación" value="S/ 70" />
                <div className="flex items-center justify-between border-t border-dashed border-slate-200 pt-3 font-bold">
                  <span>Total</span>
                  <span className="text-brand-600">S/ 100</span>
                </div>
                <p className="rounded-lg bg-brand-50 px-3 py-2 text-xs text-brand-700">
                  La consulta ya está incluida dentro del precio final.
                </p>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Trust strip */}
      <section className="border-b border-slate-100 bg-slate-50">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-6 px-4 py-8 sm:grid-cols-3 sm:px-6">
          {[
            { icon: Clock, t: "Respuesta inmediata", d: "Técnicos disponibles cerca de ti." },
            { icon: ShieldCheck, t: "100% verificados", d: "Identidad y experiencia validadas." },
            { icon: Wallet, t: "Precios transparentes", d: "Sin sorpresas. La consulta va incluida." },
          ].map((f) => (
            <div key={f.t} className="flex items-start gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-100 text-brand-600">
                <f.icon width={20} height={20} />
              </span>
              <div>
                <p className="font-bold text-slate-900">{f.t}</p>
                <p className="text-sm text-slate-500">{f.d}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Cómo funciona */}
      <section id="como-funciona" className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <SectionHead
          kicker="Cómo funciona"
          title="Reparar algo nunca fue tan fácil"
          subtitle="Tres pasos simples entre tu problema y la solución."
        />
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {HOW.map((s, i) => (
            <Card key={s.title} className="relative p-7">
              <span className="absolute right-6 top-6 text-5xl font-black text-slate-100">
                {i + 1}
              </span>
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-600 text-white shadow-sm">
                <s.icon width={22} height={22} />
              </span>
              <h3 className="mt-5 text-lg font-bold text-slate-900">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-500">{s.desc}</p>
            </Card>
          ))}
        </div>
      </section>

      {/* Categorías */}
      <section id="categorias" className="bg-slate-50 py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <SectionHead
            kicker="Categorías"
            title="¿Qué necesitas reparar hoy?"
            subtitle="Cubrimos los servicios más solicitados del hogar."
          />
          <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {CATEGORIES.map((c) => (
              <Link
                key={c.id}
                href={`/cliente/nueva?cat=${c.id}`}
                className="group"
              >
                <Card className="flex flex-col items-center gap-3 p-5 text-center transition-all hover:-translate-y-1 hover:shadow-card-hover">
                  <span
                    className={`flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br ${c.color} text-white shadow-sm transition-transform group-hover:scale-110`}
                  >
                    <CategoryIcon name={c.icon} className="h-7 w-7" />
                  </span>
                  <span className="text-sm font-bold text-slate-800">{c.name}</span>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Técnicos destacados */}
      <section id="tecnicos" className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <SectionHead
          kicker="Técnicos destacados"
          title="Profesionales que generan confianza"
          subtitle="Los mejor calificados de la plataforma esta semana."
        />
        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {FEATURED_TECHS.map((t) => (
            <TechCard key={t.id} tech={t} />
          ))}
        </div>
      </section>

      {/* Testimonios */}
      <section className="bg-brand-700 py-20 text-white">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="text-center">
            <p className="text-sm font-bold uppercase tracking-wide text-brand-200">
              Testimonios
            </p>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">
              Miles de hogares ya confían en FixYa
            </h2>
          </div>
          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {TESTIMONIALS.map((t, i) => (
              <div
                key={i}
                className="rounded-2xl bg-white/10 p-6 ring-1 ring-white/15 backdrop-blur"
              >
                <Stars value={t.rating} />
                <p className="mt-3 text-sm leading-relaxed text-brand-50">
                  “{t.comment}”
                </p>
                <div className="mt-5 flex items-center gap-3">
                  <Image
                    src={t.avatar}
                    alt=""
                    width={40}
                    height={40}
                    className="h-10 w-10 rounded-full"
                    unoptimized
                  />
                  <div>
                    <p className="text-sm font-bold">{t.name}</p>
                    <p className="text-xs text-brand-200">{t.category}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <div className="overflow-hidden rounded-3xl bg-gradient-to-br from-slate-900 to-slate-800 px-8 py-14 text-center text-white sm:px-16">
          <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
            ¿Listo para reparar lo que se rompió?
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-slate-300">
            Solicita un técnico ahora o únete como profesional y empieza a recibir
            trabajos cerca de ti.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Link href="/cliente/nueva">
              <Button variant="white" size="lg" className="w-full sm:w-auto">
                Solicitar servicio <ArrowRight width={18} height={18} />
              </Button>
            </Link>
            <Link href="/login?role=tech">
              <Button
                size="lg"
                className="w-full border border-white/25 bg-white/10 text-white hover:bg-white/20 sm:w-auto"
              >
                Registrarse como técnico
              </Button>
            </Link>
          </div>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-slate-400">
            <span className="inline-flex items-center gap-1.5"><CheckCircle2 width={15} height={15} /> Sin costo de registro</span>
            <span className="inline-flex items-center gap-1.5"><CheckCircle2 width={15} height={15} /> Pago seguro</span>
            <span className="inline-flex items-center gap-1.5"><CheckCircle2 width={15} height={15} /> Garantía de servicio</span>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-200 bg-slate-50">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
          <div className="flex flex-col items-center justify-between gap-6 sm:flex-row">
            <Logo />
            <nav className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm font-medium text-slate-500">
              <a href="#como-funciona" className="hover:text-slate-900">Cómo funciona</a>
              <a href="#categorias" className="hover:text-slate-900">Categorías</a>
              <Link href="/admin" className="hover:text-slate-900">Inversionistas</Link>
              <Link href="/login" className="hover:text-slate-900">Ingresar</Link>
            </nav>
          </div>
          <p className="mt-8 text-center text-xs text-slate-400">
            © {new Date().getFullYear()} FixYa · Demo MVP. Datos simulados con fines de presentación.
          </p>
        </div>
      </footer>
    </div>
  );
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div>
      <p className="text-2xl font-extrabold">{value}</p>
      <p className="text-xs text-brand-200">{label}</p>
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between text-slate-600">
      <span>{label}</span>
      <span className="font-semibold text-slate-900">{value}</span>
    </div>
  );
}

function SectionHead({
  kicker,
  title,
  subtitle,
}: {
  kicker: string;
  title: string;
  subtitle: string;
}) {
  return (
    <div className="mx-auto max-w-2xl text-center">
      <p className="text-sm font-bold uppercase tracking-wide text-brand-600">
        {kicker}
      </p>
      <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
        {title}
      </h2>
      <p className="mt-3 text-slate-500">{subtitle}</p>
    </div>
  );
}
