export const resume = {
  name: "Brandon Corpas Gómez",
  role: {
    es: "Desarrollador de Software Full Stack",
    en: "Full Stack Software Developer",
  },
  contact: {
    phone: "300 892 4331",
    email: "corpasdev@gmail.com",
    location: "Pital, Huila, Colombia",
    portfolio: "corpasdev.github.io",
    linkedin: "linkedin.com/in/brandoncorpas",
  },
  profile: {
    es: {
      summary:
        "Desarrollador de Software Full Stack con 3 años de experiencia en desarrollo, pruebas, documentación y monitoreo de aplicaciones web en producción.",
      frontend:
        "Vue y TypeScript en el editor visual de Applipage y vistas de consulta sobre GraphQL en Barranquilla Verde.",
      backend:
        "Strapi, GraphQL y PostgreSQL en Barranquilla Verde; Node.js y Express en el microservicio de cobros de Applipage.",
      data:
        "Pipeline ETL con web scraping en GreenHunt y apoyo en administración de bases de datos.",
      extra:
        "Estudiante de 9.° semestre de Ingeniería de Sistemas. Inglés B2+. Disponibilidad inmediata.",
    },
    en: {
      summary:
        "Full Stack Software Developer with 3 years of experience in development, testing, documentation and monitoring of production web applications.",
      frontend:
        "Vue and TypeScript in Applipage's visual editor and GraphQL query views for Barranquilla Verde.",
      backend:
        "Strapi, GraphQL and PostgreSQL at Barranquilla Verde; Node.js and Express in Applipage's billing microservice.",
      data:
        "ETL pipeline with web scraping at GreenHunt and support in database administration.",
      extra:
        "9th semester Systems Engineering student. English B2+. Immediate availability.",
    },
  },
  experience: [
    {
      role: "Desarrollador de Software Full Stack",
      company: "CooWeb Colombia S.A.S.",
      period: "Abr 2024 - Jun 2026",
      duration: "2 años, 2 meses",
      description: {
        es: [
          "Portal Barranquilla Verde (barranquillaverde.gov.co), sector público: desarrollé el portal de punta a punta (requerimientos, frontend, backend, pruebas y despliegue); modelé la base de datos en PostgreSQL, apoyé su administración (respaldo, consultas y mantenimiento) y construí con Strapi una API GraphQL que publica 3 tipos de documentos (radicados, gacetas y estados financieros) para consulta ciudadana; depuré y clasifiqué el 93% de los radicados y la normatividad, eliminando duplicados e inconsistencias; documenté tablas, reglas de clasificación, configuración y procedimientos de soporte, y configuré roles y permisos en Strapi para separar la edición interna de la consulta pública; monitoreé fallas e incidentes y di seguimiento a su solución.",
          "GreenHunt (greenhunt.net): construí un pipeline ETL que extrae con web scraping publicaciones de redes sociales, las limpia, transforma y carga en PostgreSQL para alimentar la app.",
        ],
        en: [
          "Barranquilla Verde Portal (barranquillaverde.gov.co), public sector: developed the portal end to end (requirements, frontend, backend, testing and deployment); modeled the PostgreSQL database, supported its administration (backup, queries and maintenance) and built a Strapi GraphQL API that publishes 3 document types (filings, gazettes and financial statements) for public consultation; cleaned and classified 93% of filings and regulations, removing duplicates and inconsistencies; documented tables, classification rules, configuration and support procedures, and configured Strapi roles and permissions to separate internal editing from public consultation; monitored failures and incidents and followed up on their resolution.",
          "GreenHunt (greenhunt.net): built an ETL pipeline that scrapes social media posts, cleans, transforms and loads them into PostgreSQL to feed the app.",
        ],
      },
    },
    {
      role: "Desarrollador Full Stack Web (Práctica profesional)",
      company: "Universidad Autónoma del Caribe",
      period: "Jun 2023 - Dic 2023",
      duration: "6 meses",
      description: {
        es: [
          "Portal Emisora Uniautónoma 94.1 F.M. (uniautonomafm.co): desarrollé y puse en producción el portal y una landing institucional con WordPress, Elementor y CSS personalizado; integré una encuesta a oyentes y analicé los resultados para identificar el programa de mayor audiencia (95% de valoración).",
        ],
        en: [
          "Uniautónoma Radio 94.1 F.M. portal (uniautonomafm.co): developed and deployed the portal and an institutional landing page with WordPress, Elementor and custom CSS; integrated a listener survey and analyzed results to identify the highest-rated program (95% approval).",
        ],
      },
    },
    {
      role: "Desarrollador",
      company: "SLK Custom (proyecto de grado)",
      period: "Proyecto de grado",
      duration: "",
      description: {
        es: [
          "Plataforma web de diseños estampados con IA (slk-custom.vercel.app): integré 2 APIs de IA generativa (Flux y Cloudflare) para generar los diseños; desplegada en Vercel.",
        ],
        en: [
          "AI-powered printed design web platform (slk-custom.vercel.app): integrated 2 generative AI APIs (Flux and Cloudflare) to generate designs; deployed on Vercel.",
        ],
      },
    },
    {
      role: "Desarrollador",
      company: "Applipage: editor visual y MCP",
      period: "2026 - Actualidad",
      duration: "",
      description: {
        es: [
          "MCP constructor de sitios web con editor visual en Vue y TypeScript y servidor MCP para crear y guardar páginas con IA; Supabase para autenticación y almacenamiento de proyectos; infraestructura en Cloudflare Pages para publicar los sitios de los usuarios; microservicio de cobros en Node.js, TypeScript y Express integrado con la pasarela Polar para planes premium.",
        ],
        en: [
          "MCP website builder with a visual editor in Vue and TypeScript and an MCP server to create and save pages with AI; Supabase for authentication and project storage; Cloudflare Pages infrastructure to publish users' sites; billing microservice in Node.js, TypeScript and Express integrated with the Polar payment gateway for premium plans.",
        ],
      },
    },
  ],
  skills: [
    {
      title: { es: "Idiomas", en: "Languages" },
      items: ["Inglés B2+", "Español nativo"],
      icon: "M4 5h16M4 12h16M4 19h10",
    },
    {
      title: { es: "Bases de datos", en: "Databases" },
      items: ["PostgreSQL", "MySQL", "Supabase", "Modelado relacional", "Respaldo", "Consultas y mantenimiento"],
      icon: "M4 6c0 2 3.6 3 8 3s8-1 8-3-3.6-3-8-3-8 1-8 3zM4 6v12c0 2 3.6 3 8 3s8-1 8-3V6",
    },
    {
      title: { es: "Frontend", en: "Frontend" },
      items: ["React", "Vue", "TypeScript", "JavaScript", "HTML", "CSS", "Tailwind CSS", "WordPress", "Elementor"],
      icon: "M8 16l-4-4 4-4M16 8l4 4-4 4M13 6l-2 12",
    },
    {
      title: { es: "Backend", en: "Backend" },
      items: ["Node.js", "Express", "Python (FastAPI)", "PHP", "APIs REST y GraphQL", "Strapi"],
      icon: "M4 7h16v3H4zM4 14h16v3H4zM8 10v4M16 10v4",
    },
    {
      title: { es: "Datos", en: "Data" },
      items: ["Python", "ETL", "Web scraping", "Power BI", "Excel"],
      icon: "M4 19V5M4 19h16M8 15l4-5 4 3 4-7",
    },
    {
      title: { es: "Despliegue y herramientas", en: "Deployment & tools" },
      items: ["Git", "Vercel", "Cloudflare Pages", "MCP", "Monitoreo de incidentes", "Documentación"],
      icon: "M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zM2 12h20M12 2a15 15 0 0 1 0 20M12 2a15 15 0 0 0 0 20",
    },
  ],
  education: [
    {
      title: {
        es: "Ingeniería de Sistemas (9.° semestre, plan de estudios terminado)",
        en: "Systems Engineering (9th semester, coursework completed)",
      },
      place: "Universidad Autónoma del Caribe, Barranquilla",
      period: "2022 - 2026",
    },
    {
      title: { es: "Técnico en Programación de Software", en: "Software Programming Technician" },
      place: "SENA, Centro Nacional Colombo Alemán",
      period: "2020 - 2021",
      extra: { es: "Calificación: 4.5", en: "Grade: 4.5" },
    },
    {
      title: {
        es: "Liderazgo para la Transformación Personal y Organizacional (48 horas)",
        en: "Leadership for Personal and Organizational Transformation (48 hours)",
      },
      place: "Astilleros Centro Cultural y CorFomento",
      period: "Ago - Nov 2024",
    },
  ],
  certifications: [
    {
      title: { es: "Técnico en Programación de Software", en: "Software Programming Technician" },
      issuer: "SENA",
      detail: { es: "Certificado digital · 2021", en: "Digital certificate · 2021" },
    },
    {
      title: "EF SET Certificate",
      issuer: "EF SET",
      detail: {
        es: "C2 Proficiente · 82/100 · Lectura C2 (88), Escucha C2 (75) · 17 oct 2026",
        en: "C2 Proficient · 82/100 · Reading C2 (88), Listening C2 (75) · 17 Oct 2026",
      },
    },
  ],
};
