// Todo el contenido del sitio vive aquí.
// Una sección cuya lista está vacía no se muestra, ni aparece en el menú.

const portafolio = {
  nombre: ["Jean Pool", "Bonilla Nava"],
  titulo: "Ingeniero en Sistemas Computacionales",
  roles: [
    "Desarrollo de software",
    "Frontend",
    "Análisis de datos",
    "Inteligencia artificial",
  ],
  perfil:
    "Estudiante de Ingeniería en Sistemas Computacionales con experiencia en el desarrollo de aplicaciones web y móviles. He participado en proyectos utilizando tecnologías como React, Angular y SwiftUI, desarrollando interfaces de usuario, integrando APIs REST e implementando soluciones de inteligencia artificial mediante Gemini AI. Asimismo, poseo conocimientos en análisis de datos, aplicando técnicas para el procesamiento, interpretación y visualización de información.",
  ubicacion: "Jocotitlán, México",

  contacto: {
    correo: "snapjean100@gmail.com",
    telefono: "+52 596 111 3927",
    linkedin: "https://www.linkedin.com/in/jean-bonilla-7bb600332",
    github: "https://github.com/JeanBon007",
  },

  // La más reciente primero.
  // { puesto, empresa, periodo, resumen, proyectos: [{ nombre, logros }], tecnologias }
  experiencia: [
    {
      puesto: "Desarrollador Web Full Stack",
      empresa: "Dart Container",
      periodo: "Septiembre a diciembre de 2026",
      proyectos: [
        {
          nombre: "Sistema Web Hoja de Ruta",
          logros: [
            "Desarrollé y puse en producción un sistema que digitaliza el formato físico de control de producción, con un flujo secuencial entre cuatro áreas.",
            "Implementé roles y permisos por área, validación de datos, historial de cambios, consulta con filtros, reportes gráficos y exportación a PDF, con diseño responsivo para uso en tablet.",
          ],
        },
        {
          nombre: "Reporte de Producción Plain EPS",
          logros: [
            "Sustituí un Excel manual por una aplicación web en tiempo real que conecta a los supervisores de los tres turnos con la gerencia de planta.",
            "Desarrollé un dashboard con KPIs de eficiencia por turno, cajas reales vs. meta, vasos producidos, scrap y consumo de material, con validaciones que detectan líneas bajo meta y solicitan la causa.",
            "Automaticé la conciliación de producción contra almacén e implementé entrega de turno, cierre y reapertura diaria, reportes mensuales y anuales con alertas, y bitácora de cambios.",
          ],
        },
      ],
      tecnologias: ["PHP", "MySQL", "JavaScript", "HTML5", "CSS3", "cPanel"],
    },
  ],

  // { nombre, rol, periodo, logros, tecnologias }
  proyectos: [
    {
      nombre: "Analítica E-Commerce",
      rol: "Desarrollador de Business Intelligence",
      periodo: "Julio de 2026",
      logros: [
        "Diseñé y desarrollé un pipeline ETL en Python (Pandas) para integrar, limpiar y transformar más de 100,000 transacciones de comercio electrónico, reduciendo el consumo de memoria en un 60 % mediante técnicas de downcasting.",
        "Modelé una base de datos analítica en PostgreSQL utilizando un esquema Snowflake, creando índices y vistas SQL para la segmentación de clientes mediante el modelo RFM (Recency, Frequency, Monetary).",
        "Desarrollé dashboards ejecutivos en Power BI Service y Microsoft Fabric con KPIs comerciales y logísticos para analizar ingresos, rentabilidad, desempeño de productos y comportamiento de clientes.",
        "Analicé indicadores logísticos para identificar categorías con mayores retrasos en entregas, generando información que apoyó la toma de decisiones basada en datos."
      ],
      tecnologias: [
        "Python",
        "Pandas",
        "PostgreSQL",
        "SQL",
        "Power BI",
        "Microsoft Fabric"
      ]
    },
    {
      nombre: "SmartStudy IA",
      rol: "Desarrollador Frontend (Plataforma de IA)",
      periodo: "Julio de 2026",
      logros: [
        "Diseñé y desarrollé una plataforma web orientada al aprendizaje asistido por Inteligencia Artificial utilizando React y Vite.",
        "Integré Gemini AI para implementar un asistente virtual con procesamiento de lenguaje natural (NLP), consultas contextuales y generación automática de respuestas.",
        "Desarrollé módulos para la generación automática de resúmenes, corrección gramatical y creación de cuestionarios personalizados mediante IA.",
        "Construí una interfaz moderna y responsiva con Tailwind CSS, mejorando la navegación y la experiencia del usuario."
      ],
      tecnologias: [
        "React",
        "Vite",
        "JavaScript",
        "Tailwind CSS",
        "Gemini AI",
        "React Markdown",
        "Git",
        "GitHub"
      ]
    },
    {
      nombre: "Intellix",
      rol: "Desarrollador iOS (Asistente Inteligente)",
      periodo: "Abril a junio de 2026",
      logros: [
        "Diseñé y desarrollé una aplicación nativa para iOS enfocada en asistencia inteligente utilizando SwiftUI.",
        "Integré Gemini AI para ofrecer funcionalidades de procesamiento de lenguaje natural, consultas contextuales y generación de respuestas.",
        "Implementé un sistema CRUD para la administración de usuarios, historial de conversaciones y tickets de soporte.",
        "Integré APIs REST para la comunicación entre la aplicación, servicios backend y bases de datos, garantizando un intercambio seguro y eficiente de información.",
        "Desarrollé dashboards interactivos para el seguimiento de indicadores y métricas del sistema."
      ],
      tecnologias: [
        "Swift",
        "SwiftUI",
        "Gemini AI",
        "APIs REST",
        "JSON",
        "CRUD",
        "Git",
        "GitHub",
        "Xcode"
      ]
    },
    {
      nombre: "Sistema médico",
      rol: "Desarrollador Frontend Web",
      periodo: "Octubre de 2025 a mayo de 2026",
      logros: [
        "Colaboré en el diseño y desarrollo de una aplicación web para la administración y gestión operativa de una clínica médica.",
        "Implementé un sistema de autenticación biométrica mediante FaceMesh para el reconocimiento facial y validación de usuarios en tiempo real.",
        "Integré el frontend con servicios backend mediante el consumo de APIs REST, asegurando sincronización segura de datos."
      ],
      tecnologias: [
        "React",
        "JavaScript",
        "HTML5",
        "CSS3",
        "FaceMesh",
        "APIs REST",
        "CRUD",
        "JSON",
        "Git",
        "GitHub",
        "Insomnia"
      ]
    },
    {
      nombre: "HackMTY, Monterrey",
      rol: "Desarrollador Frontend (Web & iOS)",
      periodo: "Octubre de 2025",
      logros: [
        "Colaboré en el desarrollo frontend de una solución multiplataforma dentro de un equipo multidisciplinario utilizando metodologías ágiles.",
        "Diseñé y programé interfaces web con React, HTML y CSS, creando componentes reutilizables y una experiencia responsiva.",
        "Implementé componentes nativos para iOS, contribuyendo a una experiencia fluida alineada con las guías de diseño de Apple."
      ],
      tecnologias: [
        "React",
        "SwiftUI",
        "JavaScript",
        "HTML5",
        "CSS3",
        "APIs REST",
        "CRUD",
        "Git",
        "GitHub",
        "Xcode"
      ]
    },
    {
      nombre: "Plataforma escolar",
      rol: "Desarrollador Web Frontend",
      periodo: "Enero de 2025 a febrero de 2026",
      logros: [
        "Desarrollé una aplicación web integral para la administración de una escuela de idiomas utilizando React, JavaScript, HTML y CSS.",
        "Implementé un sistema CRUD completo para la gestión de alumnos, maestros y tutores, optimizando los tiempos de actualización de información.",
        "Integré librerías de JavaScript para la generación y descarga automática de reportes escolares en formato PDF."
      ],
      tecnologias: [
        "React",
        "JavaScript",
        "HTML5",
        "CSS3",
        "APIs REST",
        "JSON",
        "CRUD",
        "Generación de PDF",
        "Git",
        "GitHub"
      ]
    },
    {
      nombre: "Hackathon CANACINTRA",
      rol: "Desarrollador Frontend Angular",
      periodo: "Septiembre de 2024",
      logros: [
        "Colaboré en un equipo multidisciplinario durante una competencia intensiva de 3 días para diseñar y desarrollar el frontend de una aplicación web corporativa.",
        "Desarrollé interfaces de usuario responsivas utilizando Angular, HTML y CSS, garantizando una experiencia consistente en distintos dispositivos.",
        "Integré el frontend con servicios backend mediante el consumo de APIs REST, asegurando la correcta comunicación y visualización de datos."
      ],
      tecnologias: [
        "Angular",
        "JavaScript",
        "HTML5",
        "CSS3",
        "APIs REST",
        "Git",
        "GitHub"
      ]
    }
  ],

  habilidades: [
    { area: "Lenguajes", items: ["JavaScript", "Python", "PHP", "Swift", "HTML5", "CSS3", "SQL"] },
    { area: "Frameworks", items: ["React", "Angular", "Vite", "SwiftUI", "Node.js", "Express"] },
    { area: "Tecnologías", items: ["APIs REST", "JSON", "Operaciones CRUD", "Diseño responsivo", "Gemini AI"] },
    { area: "Bases de datos", items: ["MySQL", "PostgreSQL", "Oracle"] },
    { area: "Análisis de datos", items: ["Pandas", "NumPy", "Power BI", "Microsoft Fabric"] },
    { area: "Herramientas", items: ["Git", "GitHub", "Insomnia", "Xcode", "Visual Studio Code", "Microsoft Excel", "cPanel"] },
    { area: "Metodologías", items: ["Scrum", "Agile"] },
    { area: "Idiomas", items: ["Español (nativo)", "Inglés (B1, intermedio)"] },
  ],

  // { nombre, emisor, fecha, id, aptitudes, url }  (url: enlace a la credencial, opcional)
  certificados: [
    {
      nombre: "Software Engineer",
      emisor: "HackerRank",
      fecha: "Septiembre de 2026",
      id: "184B01EB5A9A",
      aptitudes: ["Python", "SQL"],
    },
    {
      nombre: "SQL (Intermediate)",
      emisor: "HackerRank",
      fecha: "Agosto de 2026",
      aptitudes: ["SQL"],
    },
    {
      nombre: "JavaScript (Intermediate)",
      emisor: "HackerRank",
      fecha: "Agosto de 2026",
      aptitudes: ["JavaScript"],
    },
    {
      nombre: "Introducción a la Ciencia de Datos",
      emisor: "Santander Open Academy",
      fecha: "Julio de 2026",
    },
    { nombre: "Python Essentials 1", emisor: "Cisco", fecha: "Febrero de 2026" },
    {
      nombre: "Introducción a la programación Python",
      emisor: "Santander Open Academy",
      fecha: "Febrero de 2026",
    },
    { nombre: "HTML Essentials", emisor: "OpenEDG", fecha: "Febrero de 2026" },
  ],

  // { titulo, escuela, periodo, detalle }
  educacion: [
    {
      titulo: "Ingeniería en Sistemas Computacionales",
      escuela: "Tecnológico de Estudios Superiores de Jocotitlán",
      periodo: "Egreso estimado en abril de 2027",
      detalle: "Promedio general: 90.6 de 100",
    },
  ],
};

export default portafolio;
