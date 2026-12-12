window.PORTFOLIO_I18N = {
  es: {
    meta: {
      title: 'Pablo García Medina · Ingeniería Informática, Datos e IA',
      description: 'Portfolio de Pablo García Medina. Doble grado en Ingeniería Informática y ADE en Alicante. Pipelines de datos en Snowflake y aplicaciones de IA accesibles como DyslexiAssist.'
    },
    skip: 'Saltar al contenido principal',
    aria: {
      brandHome: 'Pablo García Medina, inicio',
      primaryNav: 'Navegación principal',
      langToggle: 'Cambiar idioma a inglés',
      openMenu: 'Abrir menú',
      closeMenu: 'Cerrar menú',
      portrait: 'Retrato de Pablo García Medina',
      copyDemoUser: 'Copiar usuario demo',
      copyDemoPass: 'Copiar contraseña demo',
      copiedToClipboard: 'Copiado al portapapeles',
      copyFailed: 'No se pudo copiar',
      newTab: ' (abre en una nueva pestaña)',
      dyslexiPreview: 'Vista previa de DyslexiAssist',
      pipelineDiagram: 'Etapa del pipeline',
      norwayChart: 'Evolución del saldo público general de Noruega (+14,1 % en 2024) frente a su saldo estructural no petrolero (-10,3 %) y Alemania (-1,7 %) entre 2015 y 2024',
      skills: 'Competencias técnicas y de negocio'
    },
    nav: {
      projects: 'Proyectos',
      experience: 'Trayectoria',
      about: 'Sobre mí',
      contact: 'Contacto'
    },
    hero: {
      title: 'Ingeniería de datos y software con visión de negocio.',
      subtitle: 'Soy Pablo García Medina, doble graduado en Ingeniería Informática y ADE. Desarrollo software y soluciones de datos e IA en Alicante.',
      cta: 'Ver proyectos',
      cvCta: 'Descargar CV (PDF)',
      portraitNote: 'Alicante · Ingeniería Informática y ADE'
    },
    projects: {
      heading: 'Proyectos',
      labels: {
        more: 'Detalles del proyecto',
        problem: 'Problema',
        contribution: 'Mi aportación',
        decisions: 'Decisiones técnicas',
        pipeline: 'Fuentes, transformaciones y calidad'
      },
      dyslexi: {
        original: 'Original',
        adapted: 'Por sílabas',
        mode: 'Modo de lectura',
        sample: 'Ca-da per-so-na tie-ne su pro-pio rit-mo de lec-tu-ra.',
        title: 'DyslexiAssist',
        meta: 'TFG de Ingeniería Informática · 10/10',
        desc: 'Desarrollé un lector para personas con dislexia que separa las sílabas por colores, lee en voz alta y explica palabras con IA.',
        problem: 'Los textos digitales estándar dificultan la decodificación y el ritmo de lectura en personas con dislexia por la densidad visual y la falta de ayudas integradas.',
        contribution: 'Diseñé y desarrollé la aplicación de extremo a extremo como TFG: lector adaptable, segmentación silábica por colores, lectura en voz alta y explicaciones por palabra.',
        decisions: 'Conecté el backend en Python con APIs de IA para explicar palabras en contexto. Cada lector puede ajustar las ayudas visuales.',
        stack: 'Python · APIs de IA · Adaptación de textos',
        demoCta: 'Abrir demo',
        demoAccess: 'Datos de acceso',
        demoUserLabel: 'Usuario:',
        demoPassLabel: 'Contraseña:',
        copy: 'Copiar',
        copied: 'Copiado',
        imageAlt: 'Lector de DyslexiAssist con sílabas por colores y opciones para explicar y escuchar una palabra.',
        caption: 'Lector de DyslexiAssist',
        fullImage: 'Ver captura completa'
      },
      dxc: {
        title: 'Pipeline de datos en Snowflake',
        meta: 'DXC Technology · 2026',
        desc: 'Construí un pipeline en Snowflake que convierte pedidos y eventos dispersos en indicadores de negocio trazables para Power BI.',
        problem: 'Los datos operacionales llegaban fragmentados y sin estandarizar, dificultando la trazabilidad y obligando a limpiezas manuales antes del reporting.',
        contribution: 'Implementé el flujo completo en Snowflake (Bronze, Silver y Gold) y el modelo de indicadores que alimenta los paneles ejecutivos en Power BI.',
        decisions: 'Ingesta sin pérdida de ficheros operacionales (eventos y pedidos) con metadatos de carga; deduplicación, tipado estricto, cruces y controles de nulidad, claves y rangos en Silver; agregación de KPIs en Gold.',
        example: 'Ejemplo con pedidos ficticios.',
        columns: ['Pedido', 'Canal', 'Importe'],
        metrics: ['Canal', 'Pedidos', 'Ventas'],
        channels: ['Web', 'Tienda'],
        total: 'Ventas totales',
        stages: [
          ['Pedidos originales', 'Se conservan los cinco registros, incluso el pedido repetido y el que llegó sin importe.'],
          ['Pedidos validados', 'Se elimina el duplicado y se aparta el pedido sin importe para revisarlo.'],
          ['Ventas por canal', 'Se agrupan los tres pedidos válidos por canal y se suman sus importes.'],
          ['Informe de ventas', 'La web aporta el 60 % de las ventas y la tienda física, el 40 %.']
        ]
      },
      norway: {
        short: 'Noruega',
        year: 'Año',
        title: 'Resiliencia macroeconómica de Noruega',
        meta: 'TFG Administración y Dirección de Empresas · 10/10 Matrícula de Honor · 2026',
        desc: 'Analicé diez años de datos fiscales para entender cómo el fondo soberano de Noruega amortigua los cambios en los ingresos del petróleo.',
        problem: 'Determinar si la fortaleza fiscal de Noruega depende solo de los ingresos petroleros o descansa en un marco institucional sostenible a largo plazo.',
        contribution: 'Recopilé y analicé series comparadas (2015–2024) de saldo fiscal, productividad, comercio exterior y reglas fiscales frente a economías de referencia como Alemania.',
        decisions: 'Contraste entre saldo público general y saldo estructural no petrolero usando datos oficiales (Banco Mundial y Ministerio de Finanzas) para aislar el efecto energético.',
        stack: 'Macroeconomía · Análisis de datos · Política económica · Estrategia',
        ruaLink: 'Leer TFG completo en RUA',
        chartTitle: 'Saldo público general vs. estructural no petrolero',
        chartUnit: '% del PIB · 2015–2024 · Gráfico 33 del TFG · Valores aproximados',
        legendGeneral: 'Noruega (saldo general)',
        legendNonOil: 'Noruega (estructural no petrolero)',
        legendRef: 'Alemania (ref.)',
        chartPeak: '+26,3%',
        findingLabel: 'Hallazgo principal',
        findingText: 'En 2024, Noruega registró un superávit del 14,1 % del PIB. Sin contar el petróleo y tras ajustar por el ciclo económico, el saldo estructural fue del −10,3 %.',
        chartFoot: 'Fuente: Banco Mundial (2026) y Ministerio de Finanzas de Noruega (2025).'
      }
    },
    timeline: {
      heading: 'Trayectoria',
      now: 'Hoy',
      activeBadge: 'En activo',
      dxc: {
        role: 'Data Engineering Intern',
        desc: 'Desarrollé un pipeline en Snowflake y cuadros de mando en Power BI durante un programa de formación en ingeniería de datos.'
      },
      mediateca: {
        org: 'Universidad de Alicante',
        role: 'Soporte técnico en Mediateca',
        desc: '400 horas de prácticas dando soporte técnico directo a estudiantes y personal docente en equipamiento y software.',
        tag1: '400 h',
        tag2: 'Soporte IT'
      },
      referee: {
        date: '2021–hoy',
        role: 'Árbitro de fútbol federado',
        desc: 'Arbitro partidos oficiales en la Comunidad Valenciana desde 2021.',
        tag1: 'Comunidad Valenciana'
      }
    },
    education: {
      heading: 'Educación',
      degree: {
        org: 'Universidad de Alicante',
        role: 'Doble Grado en Ingeniería Informática y ADE',
        desc: 'Formación conjunta en desarrollo de software, ingeniería de datos y administración de empresas.',
        statCs: 'TFG Ingeniería Informática',
        statBizVal: '10/10 · MH',
        statBiz: 'TFG ADE · Matrícula de Honor'
      }
    },
    about: {
      heading: 'Sobre mí',
      bio1: 'Estudié Ingeniería Informática y ADE en la Universidad de Alicante. Me gusta entender qué decisión hay detrás de un dato y construir las herramientas para tomarla.',
      bio2: 'Desde 2021 también arbitro partidos de fútbol federado. En el campo he aprendido a decidir bajo presión, explicar mis decisiones y resolver desacuerdos.',
      factLangLabel: 'Idiomas',
      factLangValue: 'Español nativo · Inglés (Cambridge C1 Advanced) · Alemán A1',
      factLocationLabel: 'Ubicación',
      factLocationValue: 'Alicante, España · Abierto a oportunidades'
    },
    skills: {
      dataTitle: 'Datos e ingeniería',
      csTitle: 'Ingeniería informática',
      csBody: 'Sistemas inteligentes · Gestión de bases de datos · Estructuras de datos · Programación orientada a objetos',
      bizTitle: 'Negocio y finanzas',
      bizBody: 'Dirección estratégica · Política económica · Análisis macroeconómico · Contabilidad financiera'
    },
    contact: {
      heading: 'Hablemos.',
      sub: 'Busco trabajo en desarrollo de software, ingeniería de datos o IA aplicada. Puedes escribirme aquí.',
      copy: 'Copiar correo',
      copied: 'Correo copiado',
      cvLink: 'CV (PDF)'
    },
    footer: {
      copy: '© 2026 Pablo García Medina',
      location: 'Alicante, España'
    }
  },
  en: {
    meta: {
      title: 'Pablo García Medina · Computer Engineering, Data & AI',
      description: 'Portfolio of Pablo García Medina. Dual degree in Computer Engineering and Business Administration in Alicante. Snowflake data pipelines and accessible AI apps like DyslexiAssist.'
    },
    skip: 'Skip to main content',
    aria: {
      brandHome: 'Pablo García Medina, home',
      primaryNav: 'Main navigation',
      langToggle: 'Switch language to Spanish',
      openMenu: 'Open menu',
      closeMenu: 'Close menu',
      portrait: 'Portrait of Pablo García Medina',
      copyDemoUser: 'Copy demo email',
      copyDemoPass: 'Copy demo password',
      copiedToClipboard: 'Copied to clipboard',
      copyFailed: 'Could not copy',
      newTab: ' (opens in a new tab)',
      dyslexiPreview: 'DyslexiAssist preview',
      pipelineDiagram: 'Pipeline stage',
      norwayChart: 'Evolution of Norway general fiscal balance (+14.1% in 2024) vs. non-oil structural balance (-10.3%) and Germany (-1.7%) from 2015 to 2024',
      skills: 'Technical and business skills'
    },
    nav: {
      projects: 'Projects',
      experience: 'Experience',
      about: 'About',
      contact: 'Contact'
    },
    hero: {
      title: 'Data and software engineering with a business mindset.',
      subtitle: 'I’m Pablo García Medina, a Computer Engineering and Business graduate based in Alicante. I build software, data pipelines and AI applications.',
      cta: 'View projects',
      cvCta: 'Download CV (PDF)',
      portraitNote: 'Alicante · Computer Engineering & Business'
    },
    projects: {
      heading: 'Projects',
      labels: {
        more: 'Project details',
        problem: 'Problem',
        contribution: 'My contribution',
        decisions: 'Key technical decisions',
        pipeline: 'Sources, transformations & quality'
      },
      dyslexi: {
        original: 'Original',
        adapted: 'Syllables',
        mode: 'Reading mode',
        sample: 'Each per-son reads at a dif-fer-ent pace.',
        title: 'DyslexiAssist',
        meta: 'Computer Engineering thesis · 10/10',
        desc: 'I built a reader for people with dyslexia that colours syllables, reads aloud and explains words with AI.',
        problem: 'Standard digital texts hinder decoding and reading rhythm for people with dyslexia due to visual density and the lack of built-in reading aids.',
        contribution: 'Designed and built the application end-to-end as my thesis: adaptive reader, colour-coded syllable segmentation, text-to-speech and per-word explanations.',
        decisions: 'I connected the Python backend to AI APIs for word explanations in context. Readers can adjust the visual aids.',
        stack: 'Python · AI APIs · Text adaptation',
        demoCta: 'Open live demo',
        demoAccess: 'Login details',
        demoUserLabel: 'Email:',
        demoPassLabel: 'Password:',
        copy: 'Copy',
        copied: 'Copied',
        imageAlt: 'DyslexiAssist reader with colour-coded syllables and options to explain and listen to a word.',
        caption: 'DyslexiAssist reader',
        fullImage: 'View full screenshot'
      },
      dxc: {
        title: 'Data pipeline in Snowflake',
        meta: 'DXC Technology · 2026',
        desc: 'I built a Snowflake pipeline that turns scattered orders and events into traceable business metrics for Power BI.',
        problem: 'Operational data arrived fragmented and unstandardised, breaking lineage and requiring repetitive manual cleaning before reporting.',
        contribution: 'Implemented the full Snowflake Medallion flow (Bronze, Silver and Gold) and the KPI data model feeding executive Power BI dashboards.',
        decisions: 'Lossless ingestion of operational files (events and orders) with load metadata; deduplication, strict typing, joins and null, key and range quality checks in Silver; business KPI aggregations in Gold.',
        example: 'Illustrative example using fictional orders.',
        columns: ['Order', 'Channel', 'Amount'],
        metrics: ['Channel', 'Orders', 'Sales'],
        channels: ['Web', 'Store'],
        total: 'Total sales',
        stages: [
          ['Raw orders', 'All five records are kept, including a duplicate and an order with a missing amount.'],
          ['Validated orders', 'The duplicate is removed and the order without an amount is set aside for review.'],
          ['Sales by channel', 'The three valid orders are grouped by channel and their amounts added up.'],
          ['Sales report', 'Online orders account for 60% of sales and the physical store for 40%.']
        ]
      },
      norway: {
        short: 'Norway',
        year: 'Year',
        title: 'Macroeconomic resilience of Norway',
        meta: 'Business Administration Thesis · 10/10 Honors · 2026',
        desc: 'I analysed ten years of fiscal data to understand how Norway’s sovereign wealth fund cushions fluctuations in oil revenue.',
        problem: 'Assess whether Norway’s fiscal strength relies solely on oil and gas revenues or rests on an institutional framework resilient to energy cycles.',
        contribution: 'Compiled and analysed comparative macroeconomic series (2015–2024) covering fiscal balance, productivity, foreign trade and fiscal rules against benchmark economies like Germany.',
        decisions: 'Contrasted general fiscal balance against non-oil structural balance using official World Bank and Norwegian Ministry of Finance data to isolate energy revenues.',
        stack: 'Macroeconomics · Data analysis · Economic policy · Strategy',
        ruaLink: 'Read full thesis on RUA',
        chartTitle: 'General fiscal balance vs. non-oil structural balance',
        chartUnit: '% of GDP · 2015–2024 · Thesis Figure 33 · Approximate values',
        legendGeneral: 'Norway (general balance)',
        legendNonOil: 'Norway (non-oil structural)',
        legendRef: 'Germany (ref.)',
        chartPeak: '+26.3%',
        findingLabel: 'Key finding',
        findingText: 'In 2024, Norway recorded a surplus of 14.1% of GDP. Excluding oil revenue and adjusting for the economic cycle, the structural balance was −10.3%.',
        chartFoot: 'Source: World Bank (2026) & Norwegian Ministry of Finance (2025).'
      }
    },
    timeline: {
      heading: 'Experience',
      now: 'Now',
      activeBadge: 'Active',
      dxc: {
        role: 'Data Engineering Intern',
        desc: 'Built a Snowflake pipeline and Power BI dashboards during a data engineering bootcamp.'
      },
      mediateca: {
        org: 'University of Alicante',
        role: 'Mediateca Support Intern',
        desc: '400-hour internship providing direct technical support for students and university staff across hardware and software workflows.',
        tag1: '400 h',
        tag2: 'IT Support'
      },
      referee: {
        date: '2021–present',
        role: 'Federated Football Referee',
        desc: 'Officiating competitive matches across the Valencian Community since 2021.',
        tag1: 'Valencian Community'
      }
    },
    education: {
      heading: 'Education',
      degree: {
        org: 'University of Alicante',
        role: 'Dual Degree in Computer Engineering and Business Administration',
        desc: 'Combined training in software engineering, data systems, and business administration.',
        statCs: 'Computer Engineering Thesis',
        statBizVal: '10/10 · Honours',
        statBiz: 'Business Thesis · Honours'
      }
    },
    about: {
      heading: 'About me',
      bio1: 'I studied Computer Engineering and Business Administration at the University of Alicante. I like understanding the decisions behind the data and building tools to support them.',
      bio2: 'I’ve also refereed competitive football since 2021. On the pitch I’ve learned to make decisions under pressure, explain them and resolve disagreements.',
      factLangLabel: 'Languages',
      factLangValue: 'Spanish (Native) · English (Cambridge C1 Advanced) · German (A1)',
      factLocationLabel: 'Location',
      factLocationValue: 'Alicante, Spain · Open to opportunities'
    },
    skills: {
      dataTitle: 'Data and engineering',
      csTitle: 'Computer science',
      csBody: 'Intelligent systems · Database management · Data structures · Object-oriented programming',
      bizTitle: 'Business and finance',
      bizBody: 'Strategic management · Economic policy · Macroeconomic analysis · Financial accounting'
    },
    contact: {
      heading: "Let's talk.",
      sub: 'I am looking for a role in software development, data engineering or applied AI. You can reach me here.',
      copy: 'Copy email',
      copied: 'Email copied',
      cvLink: 'CV (PDF)'
    },
    footer: {
      copy: '© 2026 Pablo García Medina',
      location: 'Alicante, Spain'
    }
  }
};
