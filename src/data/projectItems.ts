import peliculasApp from "/src/assets/peliculas-app.png";
import repetsApp from "/src/assets/repets-app.png";
import authApp from "/src/assets/auth-app.png";
import paymentsApp from "/src/assets/payments-app.png";
import notesApp from "/src/assets/notes-app-vue-nest.png";
import librarySystem from "/src/assets/library-system.png";
import quizApp from "/src/assets/quiz-app.png";

export const projectItems = [
  {
    id: 1,
    title: "Movies App",
    img: peliculasApp,
    description:
      "Aplicación web desarrollada con ReactJs y TypeScript que permite explorar y buscar películas con una interfaz moderna e intuitiva. Utilizando Tailwind CSS para un diseño responsivo y elegante, la aplicación se integra con The Movie Database API para obtener información actualizada en tiempo real. Los usuarios pueden navegar por películas populares, mejor valoradas y proximos estrenos, así como ver detalles completos de cada película, incluyendo sinopsis y trailers.",
    tecnologies: [
      { name: "ReactJs", bgClass: "bg-blue-500/50" },
      { name: "Typescript", bgClass: "bg-blue-600/50" },
      { name: "Tailwind CSS", bgClass: "bg-cyan-500/50" },
      { name: "The Movie Database API", bgClass: "bg-yellow-500/50" },
    ],
    url: "https://github.com/ArnoldOlanda/peliculas_app",
  },
  {
    id: 2,
    title: "Repets Mobile App",
    img: repetsApp,
    description:
      "Aplicación móvil fullstack desarrollada con React Native CLI y TypeScript para el frontend, con un backend robusto en Express. Utiliza PostgreSQL para gestionar datos de mascotas y alojamiento de mascotas, Socket.IO para chat en tiempo real entre dueños de mascotas, Cloudinary para almacenamiento y optimización de imágenes, y Firebase para autenticación y notificaciones push. La arquitectura permite gestionar alojamientos, paseos y servicios veterinarios, facilitando la interacción entre usuarios y proveedores de servicios para mascotas.",
    tecnologies: [
      { name: "React Native CLI", bgClass: "bg-blue-400/50" },
      { name: "Express", bgClass: "bg-gray-700/50" },
      { name: "PostgreSQL", bgClass: "bg-blue-700/50" },
      { name: "Socket.IO", bgClass: "bg-black/50" },
      { name: "TypeScript", bgClass: "bg-blue-600/50" },
      { name: "Cloudinary", bgClass: "bg-indigo-600/50" },
      { name: "Firebase", bgClass: "bg-orange-500/50" },
    ],
    url: "https://github.com/ArnoldOlanda/repetsApp",
  },
  {
    id: 3,
    title: "Auth RBAC API",
    img: authApp,
    description:
      "API REST de autenticación y autorización construida con ASP.NET Core (.NET 10), Entity Framework Core y SQL Server. Implementa JWT de corta duración con refresh token rotativo de un solo uso, guardado como hash y con detección de reutilización que revoca todas las sesiones del usuario. La autorización se basa en permisos agrupados en roles, administrables por API sin desplegar, con catálogo definido en el código y sincronizado al arrancar. Incluye rate limiting en registro y login, caché de permisos y middlewares propios para errores y tiempos de respuesta.",
    tecnologies: [
      { name: "ASP.NET Core", bgClass: "bg-purple-600/50" },
      { name: ".NET 10", bgClass: "bg-violet-700/50" },
      { name: "Entity Framework Core", bgClass: "bg-indigo-600/50" },
      { name: "SQL Server", bgClass: "bg-red-800/50" },
      { name: "JWT", bgClass: "bg-pink-600/50" },
    ],
    url: "https://github.com/ArnoldOlanda/DotNetAuthRABC",
  },
  {
    id: 4,
    title: "Payments App",
    img: paymentsApp,
    description:
      "Sistema de gestión de créditos y cobranza con app móvil, panel web y API. La app móvil, desarrollada con React Native y Expo, y el panel web con ReactJs y Material UI comparten TypeScript y Zustand para el estado. El backend en NestJS con TypeORM y PostgreSQL maneja autenticación con JWT, clientes, zonas, cuentas, pagos y reportes, además de impresión y envío de correos para la operación diaria.",
    tecnologies: [
      { name: "React Native", bgClass: "bg-blue-400/50" },
      { name: "Expo", bgClass: "bg-slate-800/50" },
      { name: "Reactjs", bgClass: "bg-blue-500/50" },
      { name: "Material UI", bgClass: "bg-sky-600/50" },
      { name: "Nestjs", bgClass: "bg-red-600/50" },
      { name: "TypeORM", bgClass: "bg-orange-600/50" },
      { name: "TypeScript", bgClass: "bg-blue-600/50" },
      { name: "Zustand", bgClass: "bg-amber-600/50" },
      { name: "PostgreSQL", bgClass: "bg-blue-700/50" },
    ],
    url: "https://github.com/ArnoldOlanda/payments-app-api",
  },
  {
    id: 5,
    title: "Notes App",
    img: notesApp,
    description:
      "Aplicación de notas desarrollada con Vue.js 3 y Pinia totalmente tipada con TypeScript. El backend en NestJS expone una API GraphQL que permite consultas flexibles y eficientes, reduciendo el over-fetching de datos. La arquitectura permite sincronización en tiempo real, búsqueda avanzada por contenido, etiquetas y categorias. La aplicacion ofrece multiples tipos de inicio de sesión via proveedores tales como Google y Github y autenticación tradicional",
    tecnologies: [
      { name: "Vuejs", bgClass: "bg-green-600/50" },
      { name: "Pinia", bgClass: "bg-yellow-600/50" },
      { name: "Nestjs", bgClass: "bg-red-600/50" },
      { name: "TypeScript", bgClass: "bg-blue-600/50" },
      { name: "GraphQL", bgClass: "bg-pink-600/50" },
      { name: "MySQL", bgClass: "bg-blue-800/50" },
    ],
    url: "https://github.com/ArnoldOlanda/notes-app-api",
  },
  {
    id: 6,
    title: "Library System App",
    img: librarySystem,
    description:
      "Sistema de gestión de librerias y utiles de escritorio desarrollado con Reactjs y Shadcn UI. Utiliza Tanstack Query para la gestión eficiente de datos en el frontend. El backend en Nestjs ofrece una arquitectura robusta y escalable, mientras que Zustand maneja el estado global de la aplicación de manera ligera. Redis se emplea para mejorar el rendimiento mediante caching, y PostgreSQL garantiza una gestión segura y eficiente de la base de datos. La aplicación permite gestionar inventarios, ventas, compras, punto de venta y reportes detallados",
    tecnologies: [
      { name: "Reactjs", bgClass: "bg-blue-500/50" },
      { name: "Shadcn UI", bgClass: "bg-slate-900/50" },
      { name: "Tanstack Query", bgClass: "bg-red-500/50" },
      { name: "Nestjs", bgClass: "bg-red-600/50" },
      { name: "Zustand", bgClass: "bg-amber-600/50" },
      { name: "Redis", bgClass: "bg-red-700/50" },
      { name: "TypeScript", bgClass: "bg-blue-600/50" },
      { name: "PostgreSQL", bgClass: "bg-blue-700/50" },
    ],
    url: "https://github.com/ArnoldOlanda/library-system-api",
  },
  {
    id: 7,
    title: "Quiz App",
    img: quizApp,
    description:
      "Aplicación móvil de quizzes donde la IA genera las preguntas por el usuario: este indica un tema, la cantidad (hasta 20) y la dificultad, y el backend consulta modelos de lenguaje (DeepSeek y MiniMax, intercambiables) para devolver preguntas de opción múltiple con su respuesta correcta, listas para revisar y guardar en su banco de preguntas. Con ellas se pueden organizar partidas en vivo con código de sala, ranking final y respuestas sincronizadas con Socket.IO, o practicar en solitario y revisar estadísticas e historial. Construida con Expo, TanStack Query y Zustand en el cliente, y NestJS con TypeORM y PostgreSQL en el servidor.",
    tecnologies: [
      { name: "IA Generativa", bgClass: "bg-fuchsia-600/50" },
      { name: "React Native", bgClass: "bg-blue-400/50" },
      { name: "Expo", bgClass: "bg-slate-800/50" },
      { name: "Tanstack Query", bgClass: "bg-red-500/50" },
      { name: "Zustand", bgClass: "bg-amber-600/50" },
      { name: "Nestjs", bgClass: "bg-red-600/50" },
      { name: "Socket.IO", bgClass: "bg-black/50" },
      { name: "TypeORM", bgClass: "bg-orange-600/50" },
      { name: "PostgreSQL", bgClass: "bg-blue-700/50" },
      { name: "TypeScript", bgClass: "bg-blue-600/50" },
    ],
    url: "https://github.com/ArnoldOlanda/quiz-app",
  },
];
