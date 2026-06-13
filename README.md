# FixYa

FixYa es una demo MVP de un marketplace de servicios técnicos y mantenimiento doméstico. Conecta clientes con técnicos cercanos, mostrando una experiencia tipo app real, pero sin backend ni configuración adicional.

Está pensado como una presentación de producto para validación comercial o inversionistas: la navegación, el chat, el estado de las solicitudes y el panel administrativo funcionan con datos simulados.

## Qué incluye

- Landing page con propuesta de valor, categorías, técnicos destacados y testimonios.
- Flujo de solicitud para clientes, con subida de fotos y seguimiento paso a paso.
- Panel del técnico con solicitudes, servicios activos e historial.
- Panel admin con métricas y gráficos para mostrar el negocio.
- Estado persistente en el navegador para que la demo se sienta continua.

## Stack

- Next.js 14 con App Router
- React 18 y TypeScript
- Tailwind CSS
- Zustand para estado global
- localStorage para persistencia de la demo
- Recharts para visualizaciones del panel admin
- lucide-react para iconos

## Estado del proyecto

Todo el contenido es simulado. La autenticación, los técnicos, las solicitudes y los pagos no están conectados a servicios externos. No se necesita Supabase, API keys ni variables de entorno para ejecutar la demo.

La lógica y los datos están separados en `lib/`, así que el proyecto puede evolucionar fácilmente hacia una integración real más adelante.

## Requisitos

- Node.js 18 o superior
- npm

## Instalación y ejecución

```bash
npm install
npm run dev
```

Luego abre `http://localhost:3000`.

## Recorrido recomendado

1. Entra en la landing principal (`/`) para ver el producto y la propuesta de valor.
2. Abre `Solicitar servicio` o navega a `/cliente/nueva` para crear una solicitud.
3. Sigue el flujo automático de la solicitud: búsqueda de técnico, chat, consulta, diagnóstico, presupuesto y cierre.
4. Explora `/tecnico` para ver la vista operativa de un técnico.
5. Entra a `/admin` para revisar las métricas pensadas para negocio e inversión.
6. Usa `/login` para cambiar de rol en cualquier momento.

## Estructura del proyecto

```text
app/
  page.tsx                 Landing principal
  login/                   Selección de rol simulada
  cliente/                 Experiencia del cliente
  tecnico/                 Experiencia del técnico
  admin/                   Panel de métricas
components/                Componentes reutilizables de UI
lib/                       Tipos, datos mock, store y utilidades
```

## Reiniciar la demo

El estado se guarda en `localStorage` con la clave `fixya-store`. Para empezar desde cero, borra los datos del sitio desde las herramientas del navegador.

## Scripts

- `npm run dev`: ejecuta el entorno de desarrollo.
- `npm run build`: genera la build de producción.
- `npm start`: inicia la app compilada.
- `npm run lint`: ejecuta linting.
