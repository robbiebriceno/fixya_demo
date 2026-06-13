import type {
  Client,
  Technician,
  Service,
  CategoryId,
  ChatMessage,
  Review,
} from "./types";
import { CATEGORIES, categoryLabel } from "./categories";

// ---- Deterministic PRNG (mulberry32) so SSR === client render ----
function seeded(seed: number) {
  return function () {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const rng = seeded(20240612);
const pick = <T>(arr: T[]): T => arr[Math.floor(rng() * arr.length)];
const between = (min: number, max: number) =>
  Math.floor(rng() * (max - min + 1)) + min;
const round2 = (n: number) => Math.round(n * 10) / 10;

const FIRST_NAMES = [
  "Carlos", "María", "José", "Ana", "Luis", "Rosa", "Jorge", "Carmen",
  "Miguel", "Lucía", "Pedro", "Elena", "Roberto", "Sofía", "Daniel",
  "Patricia", "Fernando", "Gabriela", "Andrés", "Valeria", "Ricardo",
  "Diana", "Manuel", "Claudia", "Javier", "Paola", "Eduardo", "Mónica",
  "Raúl", "Natalia", "Víctor", "Camila", "Óscar", "Andrea", "Sergio",
];
const LAST_NAMES = [
  "García", "Rodríguez", "Quispe", "Mamani", "Flores", "Torres", "Ramírez",
  "Vargas", "Castillo", "Rojas", "Díaz", "Mendoza", "Cruz", "Reyes",
  "Gutiérrez", "Chávez", "Salazar", "Paredes", "Huamán", "Espinoza",
];

const DISTRICTS = [
  "Miraflores", "San Isidro", "Surco", "La Molina", "Barranco", "Jesús María",
  "San Borja", "Magdalena", "Pueblo Libre", "Lince", "San Miguel", "Surquillo",
];

const STREETS = [
  "Av. Larco", "Calle Las Begonias", "Av. Benavides", "Jr. Berlín",
  "Av. La Encalada", "Calle Schell", "Av. Pardo", "Jr. Independencia",
  "Av. Javier Prado", "Calle Los Pinos",
];

const TECH_BIOS = [
  "Técnico certificado con amplia experiencia en reparaciones residenciales. Puntual y confiable.",
  "Especialista en soluciones rápidas y duraderas. Garantía en todos mis trabajos.",
  "Más de una década resolviendo problemas del hogar. Atención cordial y precios justos.",
  "Trabajo limpio, materiales de calidad y diagnóstico honesto. Disponible de lunes a sábado.",
  "Apasionado por dejar cada trabajo impecable. Recomendado por cientos de familias.",
];

const REVIEW_COMMENTS = [
  "Excelente servicio, llegó puntual y resolvió todo rápido.",
  "Muy profesional y ordenado. Lo recomiendo totalmente.",
  "Precio justo y trabajo de calidad. Volveré a contratarlo.",
  "Solucionó el problema en menos de una hora. Increíble.",
  "Amable y honesto con el diagnóstico. Cinco estrellas.",
  "Buen trabajo aunque tardó un poco más de lo esperado.",
  "Quedó perfecto, muy contento con el resultado.",
  "Explicó cada paso del proceso. Mucha confianza.",
  "Dejó todo limpio al terminar. Súper recomendado.",
  "Atención de primera y materiales de buena calidad.",
];

function fullName(): string {
  return `${pick(FIRST_NAMES)} ${pick(LAST_NAMES)}`;
}

function address(): string {
  return `${pick(STREETS)} ${between(100, 1850)}, ${pick(DISTRICTS)}`;
}

// ---- Problem templates per category for realistic services ----
const PROBLEM_TEMPLATES: Record<
  CategoryId,
  { title: string; desc: string }[]
> = {
  electricidad: [
    { title: "Cortocircuito en la cocina", desc: "Saltan los térmicos cada vez que enciendo el microondas. Necesito revisión urgente." },
    { title: "Tomacorrientes sin energía", desc: "Tres tomacorrientes del dormitorio dejaron de funcionar de un día para otro." },
    { title: "Instalación de luminarias LED", desc: "Quiero cambiar 6 focos por paneles LED en la sala y pasillo." },
  ],
  plomeria: [
    { title: "Fuga debajo del lavadero", desc: "Hay una gotera constante en la tubería bajo el lavadero de la cocina." },
    { title: "Inodoro tapado", desc: "El baño de visitas está tapado y el agua sube. Necesito destape." },
    { title: "Cambio de grifería", desc: "Quiero reemplazar la grifería del lavatorio del baño principal." },
  ],
  electrodomesticos: [
    { title: "Lavadora no centrifuga", desc: "La lavadora llena y lava pero no centrifuga, deja la ropa empapada." },
    { title: "Refrigeradora no enfría", desc: "La refri dejó de enfriar aunque el motor suena encendido." },
    { title: "Horno eléctrico no calienta", desc: "El horno enciende la luz pero no genera calor." },
  ],
  cerrajeria: [
    { title: "Cerradura trabada", desc: "La chapa de la puerta principal se traba y cuesta mucho abrir." },
    { title: "Cambio de cerradura", desc: "Me mudé y quiero cambiar la cerradura por seguridad." },
    { title: "Copia de llaves y ajuste", desc: "Necesito copias y que ajusten una puerta que cierra mal." },
  ],
  pintura: [
    { title: "Pintar sala y comedor", desc: "Quiero repintar la sala-comedor, aprox. 35 m², color claro." },
    { title: "Manchas de humedad", desc: "Hay manchas de humedad en el techo del dormitorio que quiero tratar y pintar." },
    { title: "Pintura de reja exterior", desc: "Reja de fachada con óxido, necesita lijado y pintura." },
  ],
  carpinteria: [
    { title: "Puerta de closet descolgada", desc: "Una puerta corrediza del closet se salió del riel." },
    { title: "Reparar cajones de cocina", desc: "Dos cajones de melamina están rotos y no cierran." },
    { title: "Instalar repisas", desc: "Quiero instalar 4 repisas flotantes en el estudio." },
  ],
};

// Service photos by category (Unsplash)
const PHOTO_POOL: Record<CategoryId, string[]> = {
  electricidad: [
    "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=600&q=70",
    "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=70",
  ],
  plomeria: [
    "https://images.unsplash.com/photo-1607472586893-edb57bdc0e39?w=600&q=70",
    "https://images.unsplash.com/photo-1585704032915-c3400ca199e7?w=600&q=70",
  ],
  electrodomesticos: [
    "https://images.unsplash.com/photo-1626806787461-102c1bfaaea1?w=600&q=70",
    "https://images.unsplash.com/photo-1610557892470-55d9e80c0bce?w=600&q=70",
  ],
  cerrajeria: [
    "https://images.unsplash.com/photo-1558002038-1055907df827?w=600&q=70",
    "https://images.unsplash.com/photo-1599420186946-7b6fb4e297f0?w=600&q=70",
  ],
  pintura: [
    "https://images.unsplash.com/photo-1562259949-e8e7689d7828?w=600&q=70",
    "https://images.unsplash.com/photo-1589939705384-5185137a7f0f?w=600&q=70",
  ],
  carpinteria: [
    "https://images.unsplash.com/photo-1601564921647-b446839a013f?w=600&q=70",
    "https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=600&q=70",
  ],
};

// ---- Generate clients ----
export const MOCK_CLIENTS: Client[] = Array.from({ length: 20 }, (_, i) => {
  const name = fullName();
  return {
    id: `cli_${i + 1}`,
    name,
    avatar: `https://i.pravatar.cc/150?img=${(i % 70) + 1}`,
    email: name.toLowerCase().replace(/[^a-z]/g, "") + "@gmail.com",
  };
});

// ---- Generate technicians ----
export const MOCK_TECHNICIANS: Technician[] = Array.from(
  { length: 15 },
  (_, i) => {
    const cat = CATEGORIES[i % CATEGORIES.length];
    const reviews = between(48, 320);
    const rating = round2(between(43, 50) / 10);
    return {
      id: `tec_${i + 1}`,
      name: fullName(),
      avatar: `https://i.pravatar.cc/150?img=${((i + 20) % 70) + 1}`,
      specialty: cat.id,
      specialtyLabel: cat.name,
      rating,
      reviews,
      jobs: between(60, 480),
      yearsExp: between(3, 18),
      bio: pick(TECH_BIOS),
      verified: rng() > 0.25,
      distanceKm: round2(between(4, 48) / 10),
    };
  },
);

export function techByCategory(cat: CategoryId): Technician {
  const matches = MOCK_TECHNICIANS.filter((t) => t.specialty === cat);
  const pool = matches.length ? matches : MOCK_TECHNICIANS;
  // best-rated nearby
  return [...pool].sort(
    (a, b) => b.rating - a.rating || a.distanceKm - b.distanceKm,
  )[0];
}

function buildConversation(
  client: Client,
  tech: Technician,
  consulta: number,
  reparacion: number,
  baseTime: number,
): ChatMessage[] {
  const t = (mins: number) => new Date(baseTime + mins * 60000).toISOString();
  return [
    { id: "m1", sender: "tech", text: `Hola ${client.name.split(" ")[0]}, soy ${tech.name.split(" ")[0]}. Vi tu solicitud, ¿me cuentas un poco más?`, time: t(1) },
    { id: "m2", sender: "client", text: "Hola! Sí, el problema empezó ayer y va empeorando.", time: t(3) },
    { id: "m3", sender: "tech", text: "Entiendo. Puedo pasar hoy a hacer el diagnóstico.", time: t(4) },
    { id: "m4", sender: "tech", proposal: { type: "consulta", consulta, total: consulta, status: "accepted" }, time: t(5) },
    { id: "m5", sender: "client", text: "Perfecto, acepto la consulta.", time: t(7) },
    { id: "m6", sender: "tech", text: "Diagnóstico realizado. Ya identifiqué la causa.", time: t(45) },
    { id: "m7", sender: "tech", proposal: { type: "presupuesto", consulta, reparacion, total: consulta + reparacion, status: "accepted" }, time: t(46) },
    { id: "m8", sender: "client", text: "De acuerdo, procede por favor.", time: t(50) },
    { id: "m9", sender: "tech", text: "Listo, trabajo completado. ¡Gracias por la confianza!", time: t(120) },
  ];
}

// ---- Generate 100 completed services ----
export const MOCK_SERVICES: Service[] = Array.from({ length: 100 }, (_, i) => {
  const client = pick(MOCK_CLIENTS);
  const cat = CATEGORIES[i % CATEGORIES.length].id;
  const tech = techByCategory(cat);
  const tpl = pick(PROBLEM_TEMPLATES[cat]);
  const consulta = pick([20, 30, 30, 40, 50]);
  const reparacion = between(4, 38) * 10;
  const daysAgo = between(1, 180);
  const createdAt = new Date(
    Date.now() - daysAgo * 86400000 - between(0, 80000000),
  ).toISOString();
  const baseTime = new Date(createdAt).getTime();
  const rating = rng() > 0.15 ? 5 : rng() > 0.4 ? 4 : 3;
  const review: Review = {
    rating,
    comment: pick(REVIEW_COMMENTS),
    date: new Date(baseTime + 130 * 60000).toISOString(),
  };

  return {
    id: `srv_${i + 1}`,
    clientId: client.id,
    client,
    technicianId: tech.id,
    technician: tech,
    category: cat,
    title: tpl.title,
    description: tpl.desc,
    address: address(),
    photos: PHOTO_POOL[cat],
    status: "rated",
    consultaPrice: consulta,
    repairPrice: reparacion,
    totalPrice: consulta + reparacion,
    messages: buildConversation(client, tech, consulta, reparacion, baseTime),
    review,
    createdAt,
  };
});

// ---- Aggregate stats for admin dashboard ----
export function adminStats() {
  const completed = MOCK_SERVICES.length;
  const revenue = MOCK_SERVICES.reduce(
    (sum, s) => sum + (s.totalPrice ?? 0),
    0,
  );
  const platformFee = Math.round(revenue * 0.18);
  const avgRating =
    MOCK_SERVICES.reduce((s, x) => s + (x.review?.rating ?? 0), 0) / completed;

  // services per category
  const byCategory = CATEGORIES.map((c) => ({
    name: c.name,
    value: MOCK_SERVICES.filter((s) => s.category === c.id).length,
  }));

  // revenue last 6 months
  const months = ["Ene", "Feb", "Mar", "Abr", "May", "Jun"];
  const now = new Date();
  const byMonth = months.map((m, idx) => {
    const base = 8200 + idx * 2400 + between(-600, 900);
    return { month: m, ingresos: base, servicios: 60 + idx * 14 };
  });

  const ratingDist = [5, 4, 3, 2, 1].map((star) => ({
    star: `${star}★`,
    count: MOCK_SERVICES.filter((s) => s.review?.rating === star).length,
  }));

  return {
    totalClients: MOCK_CLIENTS.length + 1240,
    totalTechnicians: MOCK_TECHNICIANS.length + 380,
    completed: completed + 2840,
    revenue: revenue + 318400,
    platformFee: platformFee + 57300,
    avgRating: Math.round(avgRating * 10) / 10,
    byCategory,
    byMonth,
    ratingDist,
  };
}

export const FEATURED_TECHS = [...MOCK_TECHNICIANS]
  .sort((a, b) => b.rating - a.rating || b.reviews - a.reviews)
  .slice(0, 6);

export const TESTIMONIALS = MOCK_SERVICES.filter(
  (s) => s.review && s.review.rating === 5,
)
  .slice(0, 6)
  .map((s) => ({
    name: s.client.name,
    avatar: s.client.avatar,
    comment: s.review!.comment,
    rating: s.review!.rating,
    category: categoryLabel(s.category),
  }));
