import type { Category, CategoryId } from "./types";

export const CATEGORIES: Category[] = [
  {
    id: "electricidad",
    name: "Electricidad",
    icon: "Zap",
    description: "Instalaciones, cortocircuitos, tomacorrientes",
    color: "from-amber-400 to-orange-500",
  },
  {
    id: "plomeria",
    name: "Plomería",
    icon: "Droplets",
    description: "Fugas, desagües, grifería, sanitarios",
    color: "from-sky-400 to-blue-600",
  },
  {
    id: "electrodomesticos",
    name: "Electrodomésticos",
    icon: "Refrigerator",
    description: "Lavadoras, refrigeradoras, hornos",
    color: "from-violet-400 to-purple-600",
  },
  {
    id: "cerrajeria",
    name: "Cerrajería",
    icon: "KeyRound",
    description: "Cerraduras, llaves, chapas, seguridad",
    color: "from-slate-400 to-slate-600",
  },
  {
    id: "pintura",
    name: "Pintura",
    icon: "PaintRoller",
    description: "Interiores, exteriores, acabados",
    color: "from-rose-400 to-pink-600",
  },
  {
    id: "carpinteria",
    name: "Carpintería",
    icon: "Hammer",
    description: "Muebles, puertas, melamina, reparaciones",
    color: "from-emerald-400 to-teal-600",
  },
];

export const CATEGORY_MAP: Record<CategoryId, Category> = CATEGORIES.reduce(
  (acc, c) => {
    acc[c.id] = c;
    return acc;
  },
  {} as Record<CategoryId, Category>,
);

export function categoryLabel(id: CategoryId): string {
  return CATEGORY_MAP[id]?.name ?? id;
}
