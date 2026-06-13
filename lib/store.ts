"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import type {
  Service,
  ServiceStatus,
  CategoryId,
  ChatMessage,
  Client,
} from "./types";
import { techByCategory } from "./mock-data";
import { uid } from "./utils";

export type Role = "client" | "tech" | "admin" | null;

const DEMO_CLIENT: Client = {
  id: "cli_demo",
  name: "Tú (Demo)",
  avatar: "https://i.pravatar.cc/150?img=12",
  email: "demo@fixya.app",
};

interface CreateInput {
  category: CategoryId;
  title: string;
  description: string;
  address: string;
  photos: string[];
}

interface StoreState {
  role: Role;
  currentUser: Client;
  myServices: Service[];
  // auth
  login: (role: Role) => void;
  logout: () => void;
  // flow
  createService: (input: CreateInput) => string;
  assignTechnician: (id: string) => void;
  sendClientMessage: (id: string, text: string) => void;
  pushTechMessage: (id: string, text: string) => void;
  techSendConsulta: (id: string, amount: number) => void;
  respondConsulta: (id: string, accept: boolean) => void;
  techDiagnose: (id: string) => void;
  techSendEstimate: (id: string, repair: number) => void;
  respondEstimate: (id: string, accept: boolean) => void;
  submitReview: (id: string, rating: number, comment: string) => void;
  getService: (id: string) => Service | undefined;
  reset: () => void;
}

function patch(
  services: Service[],
  id: string,
  fn: (s: Service) => Service,
): Service[] {
  return services.map((s) => (s.id === id ? fn(s) : s));
}

function msg(partial: Omit<ChatMessage, "id" | "time">): ChatMessage {
  return { id: uid("m"), time: new Date().toISOString(), ...partial };
}

export const useStore = create<StoreState>()(
  persist(
    (set, get) => ({
      role: null,
      currentUser: DEMO_CLIENT,
      myServices: [],

      login: (role) => set({ role }),
      logout: () => set({ role: null }),

      createService: (input) => {
        const id = uid("srv");
        const service: Service = {
          id,
          clientId: DEMO_CLIENT.id,
          client: DEMO_CLIENT,
          technicianId: null,
          technician: null,
          category: input.category,
          title: input.title,
          description: input.description,
          address: input.address,
          photos: input.photos,
          status: "searching",
          consultaPrice: null,
          repairPrice: null,
          totalPrice: null,
          messages: [],
          review: null,
          createdAt: new Date().toISOString(),
        };
        set((st) => ({ myServices: [service, ...st.myServices] }));
        return id;
      },

      assignTechnician: (id) =>
        set((st) => ({
          myServices: patch(st.myServices, id, (s) => {
            const tech = techByCategory(s.category);
            return {
              ...s,
              technician: tech,
              technicianId: tech.id,
              status: "assigned",
              messages: [
                msg({
                  sender: "tech",
                  text: `Hola ${s.client.name.split(" ")[0]} 👋 Soy ${tech.name.split(" ")[0]}, técnico en ${tech.specialtyLabel.toLowerCase()}. Vi tu solicitud "${s.title}". ¿Me das más detalles?`,
                }),
              ],
            };
          }),
        })),

      sendClientMessage: (id, text) =>
        set((st) => ({
          myServices: patch(st.myServices, id, (s) => ({
            ...s,
            messages: [...s.messages, msg({ sender: "client", text })],
          })),
        })),

      pushTechMessage: (id, text) =>
        set((st) => ({
          myServices: patch(st.myServices, id, (s) => ({
            ...s,
            messages: [...s.messages, msg({ sender: "tech", text })],
          })),
        })),

      techSendConsulta: (id, amount) =>
        set((st) => ({
          myServices: patch(st.myServices, id, (s) => ({
            ...s,
            status: "quote_sent" as ServiceStatus,
            consultaPrice: amount,
            messages: [
              ...s.messages,
              msg({
                sender: "tech",
                text: "Te dejo mi propuesta de consulta a domicilio:",
              }),
              msg({
                sender: "tech",
                proposal: {
                  type: "consulta",
                  consulta: amount,
                  total: amount,
                  status: "pending",
                },
              }),
            ],
          })),
        })),

      respondConsulta: (id, accept) =>
        set((st) => ({
          myServices: patch(st.myServices, id, (s) => {
            const messages = s.messages.map((m) =>
              m.proposal && m.proposal.type === "consulta"
                ? {
                    ...m,
                    proposal: {
                      ...m.proposal,
                      status: accept ? ("accepted" as const) : ("rejected" as const),
                    },
                  }
                : m,
            );
            if (!accept) {
              return {
                ...s,
                status: "assigned" as ServiceStatus,
                messages: [
                  ...messages,
                  msg({ sender: "client", text: "Por ahora no, gracias." }),
                ],
              };
            }
            return {
              ...s,
              status: "on_the_way" as ServiceStatus,
              messages: [
                ...messages,
                msg({ sender: "client", text: "¡Acepto! Te espero." }),
                msg({
                  sender: "tech",
                  text: "Perfecto, voy en camino. Llego en aproximadamente 25 minutos. 🚗",
                }),
              ],
            };
          }),
        })),

      techDiagnose: (id) =>
        set((st) => ({
          myServices: patch(st.myServices, id, (s) => ({
            ...s,
            status: "diagnosed" as ServiceStatus,
            messages: [
              ...s.messages,
              msg({
                sender: "tech",
                text: "Ya realicé el diagnóstico ✅ Identifiqué la causa del problema. Preparo el presupuesto del servicio.",
              }),
            ],
          })),
        })),

      techSendEstimate: (id, repair) =>
        set((st) => ({
          myServices: patch(st.myServices, id, (s) => ({
            ...s,
            status: "estimate_sent" as ServiceStatus,
            repairPrice: repair,
            totalPrice: (s.consultaPrice ?? 0) + repair,
            messages: [
              ...s.messages,
              msg({
                sender: "tech",
                proposal: {
                  type: "presupuesto",
                  consulta: s.consultaPrice ?? 0,
                  reparacion: repair,
                  total: (s.consultaPrice ?? 0) + repair,
                  status: "pending",
                },
              }),
            ],
          })),
        })),

      respondEstimate: (id, accept) =>
        set((st) => ({
          myServices: patch(st.myServices, id, (s) => {
            const messages = s.messages.map((m) =>
              m.proposal && m.proposal.type === "presupuesto"
                ? {
                    ...m,
                    proposal: {
                      ...m.proposal,
                      status: accept ? ("accepted" as const) : ("rejected" as const),
                    },
                  }
                : m,
            );
            if (!accept) {
              return {
                ...s,
                status: "diagnosed" as ServiceStatus,
                messages: [
                  ...messages,
                  msg({ sender: "client", text: "Déjame pensarlo un poco." }),
                ],
              };
            }
            return {
              ...s,
              status: "completed" as ServiceStatus,
              messages: [
                ...messages,
                msg({ sender: "client", text: "Aprobado, adelante 👍" }),
                msg({
                  sender: "tech",
                  text: "¡Listo! Trabajo completado. Gracias por confiar en FixYa 🙌",
                }),
              ],
            };
          }),
        })),

      submitReview: (id, rating, comment) =>
        set((st) => ({
          myServices: patch(st.myServices, id, (s) => ({
            ...s,
            status: "rated" as ServiceStatus,
            review: { rating, comment, date: new Date().toISOString() },
          })),
        })),

      getService: (id) => get().myServices.find((s) => s.id === id),

      reset: () => set({ myServices: [], role: null }),
    }),
    {
      name: "fixya-store",
      partialize: (st) => ({ myServices: st.myServices, role: st.role }),
    },
  ),
);
