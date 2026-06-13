export type CategoryId =
  | "electricidad"
  | "plomeria"
  | "electrodomesticos"
  | "cerrajeria"
  | "pintura"
  | "carpinteria";

export interface Category {
  id: CategoryId;
  name: string;
  icon: string; // lucide icon name
  description: string;
  color: string; // tailwind gradient classes
}

export interface Technician {
  id: string;
  name: string;
  avatar: string;
  specialty: CategoryId;
  specialtyLabel: string;
  rating: number;
  reviews: number;
  jobs: number;
  yearsExp: number;
  bio: string;
  verified: boolean;
  distanceKm: number;
}

export interface Client {
  id: string;
  name: string;
  avatar: string;
  email: string;
}

export type ServiceStatus =
  | "searching" // buscando técnico
  | "assigned" // técnico encontrado
  | "quote_sent" // propuesta de consulta enviada
  | "on_the_way" // técnico en camino (consulta aceptada)
  | "diagnosed" // diagnóstico realizado
  | "estimate_sent" // presupuesto total enviado
  | "completed" // trabajo completado (aprobado)
  | "rated"; // calificado

export interface ChatMessage {
  id: string;
  sender: "client" | "tech";
  text?: string;
  image?: string;
  proposal?: {
    type: "consulta" | "presupuesto";
    consulta?: number;
    reparacion?: number;
    total: number;
    status: "pending" | "accepted" | "rejected";
  };
  time: string; // ISO
}

export interface Review {
  rating: number;
  comment: string;
  date: string;
}

export interface Service {
  id: string;
  clientId: string;
  client: Client;
  technicianId: string | null;
  technician: Technician | null;
  category: CategoryId;
  title: string;
  description: string;
  address: string;
  photos: string[];
  status: ServiceStatus;
  consultaPrice: number | null;
  repairPrice: number | null;
  totalPrice: number | null;
  messages: ChatMessage[];
  review: Review | null;
  createdAt: string;
}
