# FixYa — Demo MVP

Marketplace de servicios técnicos y mantenimiento doméstico que conecta clientes con técnicos cercanos. Pensado como **demo MVP para inversionistas**: corre al instante, sin backend ni configuración.

> Mezcla entre Fiverr y Uber para reparaciones del hogar.

## Stack

- **Next.js 14** (App Router) + **React 18** + **TypeScript**
- **TailwindCSS** (componentes estilo shadcn, hechos a mano)
- **Zustand** + `localStorage` para el estado de la demo
- **Recharts** para los gráficos del panel admin
- **lucide-react** para iconografía

> Datos 100% simulados. La autenticación, el técnico y los pagos son **mock**. No requiere Supabase ni claves de API. La capa de datos está aislada en `lib/` por si se quiere conectar Supabase más adelante.

## Cómo correrlo

```bash
npm install
npm run dev
```

Abre http://localhost:3000

## Recorrido sugerido para la demo

1. **Landing** (`/`) — hero, cómo funciona, categorías, técnicos destacados, testimonios.
2. **Solicitar servicio** (`/cliente/nueva`) — elige categoría, describe el problema, sube fotos y envía.
3. **Solicitud en vivo** — observa el flujo automatizado:
   - Buscando técnico → **Técnico encontrado**
   - Chat + **propuesta de consulta** (aceptar/rechazar)
   - **Técnico en camino** → **Diagnóstico realizado**
   - **Presupuesto** (consulta incluida en el total) → aprobar
   - **Trabajo completado** → **calificación** con estrellas
4. **Panel del técnico** (`/tecnico`) — solicitudes, servicios activos, historial.
5. **Panel admin** (`/admin`) — métricas de negocio y gráficos para inversionistas.

Cambia de vista en cualquier momento desde `/login`.

## Estructura

```
app/
  page.tsx                       Landing
  login/                         Selección de rol (auth simulada)
  cliente/                       Dashboard, nueva solicitud, detalle, historial
  tecnico/                       Dashboard, detalle de servicio, historial
  admin/                         Panel de métricas con gráficos
components/                      UI y piezas reutilizables
lib/                             types, mock-data, store (zustand), utils
```

## Reiniciar la demo

El estado vive en `localStorage` (`fixya-store`). Para empezar de cero, borra el almacenamiento del sitio en las DevTools del navegador.
