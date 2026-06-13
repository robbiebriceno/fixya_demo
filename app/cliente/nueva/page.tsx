"use client";

import { Suspense, useRef, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Camera,
  Check,
  ImagePlus,
  Loader2,
  X,
} from "lucide-react";
import { AppHeader } from "@/components/app-header";
import { Button, Card, Input, Label, Textarea } from "@/components/ui";
import { CategoryIcon } from "@/components/icon";
import { CATEGORIES } from "@/lib/categories";
import type { CategoryId } from "@/lib/types";
import { resizeImage } from "@/lib/image";
import { useStore } from "@/lib/store";
import { cn } from "@/lib/utils";

const SAMPLE: Record<CategoryId, string[]> = {
  electricidad: [
    "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=500&q=70",
    "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=500&q=70",
  ],
  plomeria: [
    "https://images.unsplash.com/photo-1607472586893-edb57bdc0e39?w=500&q=70",
    "https://images.unsplash.com/photo-1585704032915-c3400ca199e7?w=500&q=70",
  ],
  electrodomesticos: [
    "https://images.unsplash.com/photo-1626806787461-102c1bfaaea1?w=500&q=70",
    "https://images.unsplash.com/photo-1610557892470-55d9e80c0bce?w=500&q=70",
  ],
  cerrajeria: [
    "https://images.unsplash.com/photo-1558002038-1055907df827?w=500&q=70",
    "https://images.unsplash.com/photo-1599420186946-7b6fb4e297f0?w=500&q=70",
  ],
  pintura: [
    "https://images.unsplash.com/photo-1562259949-e8e7689d7828?w=500&q=70",
    "https://images.unsplash.com/photo-1589939705384-5185137a7f0f?w=500&q=70",
  ],
  carpinteria: [
    "https://images.unsplash.com/photo-1601564921647-b446839a013f?w=500&q=70",
    "https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=500&q=70",
  ],
};

function NuevaInner() {
  const router = useRouter();
  const params = useSearchParams();
  const createService = useStore((s) => s.createService);
  const fileRef = useRef<HTMLInputElement>(null);

  const initialCat = (params.get("cat") as CategoryId) || null;
  const [category, setCategory] = useState<CategoryId | null>(
    CATEGORIES.some((c) => c.id === initialCat) ? initialCat : null,
  );
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [address, setAddress] = useState("");
  const [photos, setPhotos] = useState<string[]>([]);
  const [uploading, setUploading] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const valid = category && title.trim() && description.trim() && address.trim();

  const togglePhoto = (url: string) =>
    setPhotos((p) =>
      p.includes(url) ? p.filter((x) => x !== url) : [...p, url],
    );

  const onUpload = async (files: FileList | null) => {
    if (!files?.length) return;
    setUploading(true);
    try {
      const added = await Promise.all(
        Array.from(files).slice(0, 4).map((f) => resizeImage(f)),
      );
      setPhotos((p) => [...p, ...added]);
    } finally {
      setUploading(false);
    }
  };

  const submit = () => {
    if (!valid || !category) return;
    setSubmitting(true);
    const finalPhotos = photos.length ? photos : SAMPLE[category].slice(0, 1);
    const id = createService({
      category,
      title: title.trim(),
      description: description.trim(),
      address: address.trim(),
      photos: finalPhotos,
    });
    router.push(`/cliente/solicitud/${id}`);
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <AppHeader role="client" />
      <main className="mx-auto max-w-2xl px-4 py-8 sm:px-6">
        <Link
          href="/cliente"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-500 hover:text-slate-900"
        >
          <ArrowLeft width={16} height={16} /> Volver
        </Link>
        <h1 className="mt-4 text-2xl font-extrabold tracking-tight text-slate-900">
          Nueva solicitud
        </h1>
        <p className="mt-1 text-slate-500">
          Cuéntanos qué necesitas y te conectamos con un técnico cercano.
        </p>

        {/* 1. Category */}
        <Card className="mt-6 p-6">
          <Label>1. Categoría del problema</Label>
          <div className="mt-3 grid grid-cols-3 gap-3 sm:grid-cols-6">
            {CATEGORIES.map((c) => {
              const active = category === c.id;
              return (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => setCategory(c.id)}
                  className={cn(
                    "flex flex-col items-center gap-2 rounded-xl border-2 p-3 transition-all",
                    active
                      ? "border-brand-500 bg-brand-50"
                      : "border-transparent bg-slate-50 hover:bg-slate-100",
                  )}
                >
                  <span
                    className={`flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br ${c.color} text-white`}
                  >
                    <CategoryIcon name={c.icon} className="h-5 w-5" />
                  </span>
                  <span className="text-[11px] font-semibold leading-tight text-slate-700">
                    {c.name}
                  </span>
                </button>
              );
            })}
          </div>
        </Card>

        {/* 2. Details */}
        <Card className="mt-5 p-6">
          <Label>2. Detalles</Label>
          <div className="mt-3 space-y-4">
            <div>
              <Label htmlFor="title" className="font-medium">
                Título del problema
              </Label>
              <Input
                id="title"
                placeholder="Ej. Fuga debajo del lavadero"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
              />
            </div>
            <div>
              <Label htmlFor="desc" className="font-medium">
                Descripción
              </Label>
              <Textarea
                id="desc"
                rows={4}
                placeholder="Describe qué sucede, desde cuándo y cualquier detalle útil…"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              />
            </div>
            <div>
              <Label htmlFor="addr" className="font-medium">
                Dirección
              </Label>
              <Input
                id="addr"
                placeholder="Av. Larco 123, Miraflores"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
              />
            </div>
          </div>
        </Card>

        {/* 3. Photos */}
        <Card className="mt-5 p-6">
          <div className="flex items-center justify-between">
            <Label className="mb-0">3. Fotos (opcional)</Label>
            <span className="text-xs text-slate-400">{photos.length} seleccionadas</span>
          </div>

          <input
            ref={fileRef}
            type="file"
            accept="image/*"
            multiple
            hidden
            onChange={(e) => onUpload(e.target.files)}
          />

          <div className="mt-3 grid grid-cols-3 gap-3 sm:grid-cols-4">
            <button
              type="button"
              onClick={() => fileRef.current?.click()}
              className="flex aspect-square flex-col items-center justify-center gap-1 rounded-xl border-2 border-dashed border-slate-300 text-slate-400 transition hover:border-brand-400 hover:text-brand-500"
            >
              {uploading ? (
                <Loader2 width={22} height={22} className="animate-spin" />
              ) : (
                <ImagePlus width={22} height={22} />
              )}
              <span className="text-[11px] font-semibold">Subir</span>
            </button>

            {/* uploaded photos */}
            {photos
              .filter((p) => p.startsWith("data:"))
              .map((p, i) => (
                <PhotoThumb key={`u${i}`} src={p} onRemove={() => togglePhoto(p)} />
              ))}
          </div>

          {/* sample suggestions */}
          {category && (
            <>
              <p className="mt-4 flex items-center gap-1.5 text-xs font-medium text-slate-400">
                <Camera width={13} height={13} /> O usa una foto de ejemplo
              </p>
              <div className="mt-2 grid grid-cols-3 gap-3 sm:grid-cols-4">
                {SAMPLE[category].map((url) => {
                  const active = photos.includes(url);
                  return (
                    <button
                      key={url}
                      type="button"
                      onClick={() => togglePhoto(url)}
                      className={cn(
                        "relative aspect-square overflow-hidden rounded-xl ring-2 transition",
                        active ? "ring-brand-500" : "ring-transparent hover:ring-slate-300",
                      )}
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={url} alt="" className="h-full w-full object-cover" />
                      {active && (
                        <span className="absolute right-1.5 top-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-brand-600 text-white">
                          <Check width={12} height={12} />
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </>
          )}
        </Card>

        {/* Submit */}
        <div className="sticky bottom-4 mt-6">
          <Button
            size="lg"
            className="w-full shadow-lg shadow-brand-600/25"
            disabled={!valid || submitting}
            onClick={submit}
          >
            {submitting ? (
              <>
                <Loader2 width={18} height={18} className="animate-spin" /> Enviando…
              </>
            ) : (
              <>
                Solicitar ayuda <ArrowRight width={18} height={18} />
              </>
            )}
          </Button>
        </div>
      </main>
    </div>
  );
}

function PhotoThumb({ src, onRemove }: { src: string; onRemove: () => void }) {
  return (
    <div className="relative aspect-square overflow-hidden rounded-xl">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt="" className="h-full w-full object-cover" />
      <button
        type="button"
        onClick={onRemove}
        className="absolute right-1.5 top-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-black/60 text-white hover:bg-black/80"
      >
        <X width={12} height={12} />
      </button>
    </div>
  );
}

export default function NuevaSolicitudPage() {
  return (
    <Suspense fallback={null}>
      <NuevaInner />
    </Suspense>
  );
}
