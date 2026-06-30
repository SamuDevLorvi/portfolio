export type Project = {
     title: string;
     category: string;
     image: string;
     description: string;
     stack: string[];
     features: string[];
     github?: string;
     demo?: string;
};

export const projects: Project[] = [
     {
          title: "Construcciones J.M",
          category: "Web Corporativa",
          image: "/assets/construccionesJM.webp",
          description:
               "Página web moderna para una empresa de reformas, enfocada en presentación de servicios y contacto.",
          stack: ["React", "TypeScript", "CSS", "Vite"],
          features: [
               "Landing responsive",
               "Secciones animadas",
               "Diseño adaptado a negocio real",
               "Formulario de contacto",
          ],
          github: "https://github.com/SamuDevLorvi/construcciones-restauraciones-jm.git",
          demo: "#",
     },
     {
          title: "Gym Web Tracker",
          category: "Aplicación Fullstack",
          image: "/assets/gymTracker.webp",
          description:
               "Aplicación orientada al seguimiento de entrenamientos, ejercicios, series y progresión.",
          stack: ["React", "NestJS", "Prisma", "TypeScript"],
          features: [
               "Registro de entrenamientos",
               "Gestión de ejercicios",
               "Backend con NestJS",
               "Base de datos con Prisma",
          ],
          github: "https://github.com/SamuDevLorvi",
          demo: "#",
     },
     {
          title: "FL Fit",
          category: "Web Corporativa",
          image: "/assets/flfit.webp",
          description:
               "Landing page profesional desarrollada para un equipo de entrenadores personales, enfocada en la captación de clientes y la presentación de sus servicios.",
          stack: ["React", "TypeScript", "GSAP", "CSS3"],
          features: [
               "Diseño responsive",
               "Animaciones con GSAP",
               "Formulario de contacto",
               "Optimización SEO y rendimiento",
          ],
          github: "https://github.com/SamuDevLorvi/FLFit-React.git",
          demo: "https://flfit.es",
     },
     {
          title: "PadelBooking Platform",
          category: "Aplicación Fullstack",
          image: "/assets/padelBooking.webp",
          description:
               "Aplicación web para gestionar reservas de pistas de pádel, usuarios y horarios disponibles.",
          stack: ["Vue 3", "Express", "MySQL", "JavaScript"],
          features: [
               "Reserva de pistas por fecha y hora",
               "Gestión de usuarios",
               "API REST propia",
               "Diseño responsive",
          ],
          github: "https://github.com/SamuDevLorvi/proyecto-reservas-padel.git",
          demo: "#",
     },
];
