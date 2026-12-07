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
      demoCredentials: 'Credenciales de acceso demo',
      copyDemoUser: 'Copiar usuario demo',
      copyDemoPass: 'Copiar contraseña demo',
      dyslexiPreview: 'Vista previa de DyslexiAssist',
      dyslexiFullImage: 'Ver captura completa de DyslexiAssist (abre en otra pestaña)',
      pipelineDiagram: 'Esquema del pipeline Medallion en Snowflake',
      medallionTable: 'Capas del pipeline Medallion en Snowflake',
      norwayChart: 'Evolución del saldo público general de Noruega (+14,1 % en 2024) frente a su saldo estructural no petrolero (-10,3 %) y Alemania (-1,7 %) entre 2015 y 2024',
      chronoChart: 'Línea temporal de trayectoria de 2021 a hoy',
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
      subtitle: 'Soy Pablo García Medina, doble graduado en Ingeniería Informática y ADE en Alicante. Trabajo con Python, SQL, Snowflake e IA aplicada.',
      cta: 'Ver proyectos',
      cvCta: 'Descargar CV (PDF)',
      portraitNote: 'Alicante · Ingeniería Informática y ADE'
    },
    projects: {
      heading: 'Proyectos',
      labels: {
        problem: 'Problema',
        contribution: 'Mi aportación',
        decisions: 'Decisiones técnicas',
        pipeline: 'Fuentes, transformaciones y calidad',
        outcome: 'Resultado'
      },
      dyslexi: {
        title: 'DyslexiAssist',
        meta: 'TFG de Ingeniería Informática · 10/10',
        desc: 'Aplicación web accesible para adaptar textos a personas con dislexia mediante sílabas por colores, lectura en voz alta y explicaciones contextuales con Gemini.',
        problem: 'Los textos digitales estándar dificultan la decodificación y el ritmo de lectura en personas con dislexia por la densidad visual y la falta de ayudas integradas.',
        contribution: 'Diseñé y desarrollé la aplicación de extremo a extremo como TFG: lector adaptable, segmentación silábica por colores, lectura en voz alta y explicaciones por palabra.',
        decisions: 'Backend en Python conectado a Gemini Flash API para respuestas rápidas de baja latencia, separación visual por sílabas no intrusiva y controles configurables.',
        outcome: 'Calificado con 10/10 en el TFG de Ingeniería Informática y desplegado como demo funcional accesible en producción.',
        stack: 'Python · Gemini Flash API · Adaptación de textos',
        demoCta: 'Abrir demo ↗',
        demoAccess: 'Datos de acceso a la demo',
        demoUserLabel: 'Usuario:',
        demoPassLabel: 'Contraseña:',
        copy: 'Copiar',
        copied: 'Copiado',
        imageAlt: 'Lector de DyslexiAssist con sílabas por colores y opciones para explicar y escuchar una palabra.',
        caption: 'El lector en uso: sílabas por colores y ayuda sobre cada palabra.',
        fullImage: 'Ver captura completa ↗'
      },
      dxc: {
        title: 'Pipeline de datos en Snowflake',
        meta: 'DXC Technology · 2026',
        desc: 'Pipeline analítico con arquitectura Medallion en Snowflake para transformar datos operacionales en cuadros de mando listos para negocio en Power BI.',
        problem: 'Los datos operacionales llegaban fragmentados y sin estandarizar, dificultando la trazabilidad y obligando a limpiezas manuales antes del reporting.',
        contribution: 'Implementé el flujo completo en Snowflake (Bronze, Silver y Gold) y el modelo de indicadores que alimenta los paneles ejecutivos en Power BI.',
        decisions: 'Ingesta sin pérdida de ficheros operacionales (eventos y pedidos) con metadatos de carga; deduplicación, tipado estricto, cruces y controles de nulidad, claves y rangos en Silver; agregación de KPIs en Gold.',
        outcome: 'Modelo analítico reproducible y trazable de principio a fin, con métricas consistentes listas para consumo directo en Power BI.',
        flowSources: 'Fuentes',
        flowSourcesSub: 'CSV / Ops',
        flowBronzeSub: 'Ingesta cruda',
        flowSilverSub: 'Calidad + SQL',
        flowGoldSub: 'KPIs negocio',
        flowBiSub: 'Dashboards',
        colLayer: 'Capa',
        colTable: 'Tabla modelo',
        colStatus: 'Estado',
        stBronze: 'Ingesta',
        stSilver: 'Validado',
        stGold: 'Power BI',
        bronzeTitle: 'Bronze: ingesta sin pérdida',
        bronzeDesc: 'Almacenamiento fiel de las fuentes originales en Snowflake con metadatos de carga y trazabilidad completa.',
        silverTitle: 'Silver: limpieza y modelado',
        silverDesc: 'Deduplicación, tipado estricto, reglas de calidad y unión de tablas operacionales en un modelo consistente.',
        goldTitle: 'Gold: métricas listas para Power BI',
        goldDesc: 'Tablas agregadas orientadas a negocio, KPIs validados y cuadros de mando ejecutivos.'
      },
      norway: {
        title: 'Resiliencia macroeconómica de Noruega',
        meta: 'TFG Administración y Dirección de Empresas · 10/10 Matrícula de Honor · 2026',
        desc: 'Estudio macroeconómico sobre la economía noruega y el papel de su fondo soberano (GPFG) para amortiguar los ciclos energéticos.',
        problem: 'Determinar si la fortaleza fiscal de Noruega depende solo de los ingresos petroleros o descansa en un marco institucional sostenible a largo plazo.',
        contribution: 'Recopilé y analicé series comparadas (2015–2024) de saldo fiscal, productividad, comercio exterior y reglas fiscales frente a economías de referencia como Alemania.',
        decisions: 'Contraste entre saldo público general y saldo estructural no petrolero usando datos oficiales (Banco Mundial y Ministerio de Finanzas) para aislar el efecto energético.',
        outcome: 'Calificado con 10/10 y Matrícula de Honor en ADE, publicado en abierto en el repositorio institucional RUA de la Universidad de Alicante.',
        stack: 'Macroeconomía · Análisis de datos · Política económica · Estrategia',
        ruaLink: 'Leer TFG completo en RUA ↗',
        chartTitle: 'Saldo público general vs. estructural no petrolero',
        chartUnit: '% del PIB · 2015–2024 · Gráfico 33 del TFG',
        legendGeneral: 'Noruega (saldo general)',
        legendNonOil: 'Noruega (estructural no petrolero)',
        legendRef: 'Alemania (ref.)',
        chartPeak: '+26,3%',
        findingLabel: 'Hallazgo principal',
        findingText: 'La brecha entre el saldo general (+14,1 % en 2024) y el estructural no petrolero (−10,3 %) revela que la economía continental opera con déficit estructural, pero la regla fiscal del 3 % (handlingsregelen) lo cubre de forma sostenible con rendimientos del fondo soberano sin emitir deuda.',
        chartFoot: 'Fuente: Banco Mundial (2026) y Ministerio de Finanzas de Noruega (2025).'
      }
    },
    timeline: {
      heading: 'Trayectoria',
      now: 'Hoy',
      activeBadge: 'En activo',
      dxc: {
        role: 'Data Engineering Intern',
        desc: 'Bootcamp de ingeniería de datos, desarrollo de un pipeline Medallion en Snowflake y cuadros de mando en Power BI.'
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
        statBiz: 'TFG ADE · Matrícula de Honor'
      }
    },
    about: {
      heading: 'Sobre mí',
      bio1: 'Soy de Alicante y he estudiado Ingeniería Informática y ADE en la Universidad de Alicante. Mis proyectos van de la adaptación de textos a la ingeniería de datos y el análisis económico.',
      bio2: 'También soy árbitro de fútbol federado desde 2021.',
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
      cvLink: 'CV (PDF) ↓'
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
      demoCredentials: 'Demo login credentials',
      copyDemoUser: 'Copy demo email',
      copyDemoPass: 'Copy demo password',
      dyslexiPreview: 'DyslexiAssist preview',
      dyslexiFullImage: 'View full DyslexiAssist screenshot (opens in a new tab)',
      pipelineDiagram: 'Snowflake Medallion pipeline diagram',
      medallionTable: 'Snowflake Medallion pipeline layers',
      norwayChart: 'Evolution of Norway general fiscal balance (+14.1% in 2024) vs. non-oil structural balance (-10.3%) and Germany (-1.7%) from 2015 to 2024',
      chronoChart: 'Experience timeline from 2021 to present',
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
      subtitle: "I'm Pablo García Medina, a Computer Engineering and Business graduate in Alicante. I work with Python, SQL, Snowflake, and applied AI.",
      cta: 'View projects',
      cvCta: 'Download CV (PDF)',
      portraitNote: 'Alicante · Computer Engineering & Business'
    },
    projects: {
      heading: 'Projects',
      labels: {
        problem: 'Problem',
        contribution: 'My contribution',
        decisions: 'Key technical decisions',
        pipeline: 'Sources, transformations & quality',
        outcome: 'Outcome'
      },
      dyslexi: {
        title: 'DyslexiAssist',
        meta: 'Computer Engineering thesis · 10/10',
        desc: 'Accessible web application that adapts texts for people with dyslexia using colour-coded syllables, text-to-speech and contextual Gemini explanations.',
        problem: 'Standard digital texts hinder decoding and reading rhythm for people with dyslexia due to visual density and the lack of built-in reading aids.',
        contribution: 'Designed and built the application end-to-end as my thesis: adaptive reader, colour-coded syllable segmentation, text-to-speech and per-word explanations.',
        decisions: 'Python backend integrated with Gemini Flash API for low-latency explanations, non-intrusive syllable colour separation and user-configurable accessibility controls.',
        outcome: 'Awarded 10/10 on the Computer Engineering thesis and deployed as a live, accessible production demo.',
        stack: 'Python · Gemini Flash API · Text adaptation',
        demoCta: 'Open live demo ↗',
        demoAccess: 'Demo login details',
        demoUserLabel: 'Email:',
        demoPassLabel: 'Password:',
        copy: 'Copy',
        copied: 'Copied',
        imageAlt: 'DyslexiAssist reader with colour-coded syllables and options to explain and listen to a word.',
        caption: 'The reader in use: colour-coded syllables and help with individual words.',
        fullImage: 'View full screenshot ↗'
      },
      dxc: {
        title: 'Data pipeline in Snowflake',
        meta: 'DXC Technology · 2026',
        desc: 'Medallion analytics pipeline in Snowflake transforming raw operational data into business-ready dashboards in Power BI.',
        problem: 'Operational data arrived fragmented and unstandardised, breaking lineage and requiring repetitive manual cleaning before reporting.',
        contribution: 'Implemented the full Snowflake Medallion flow (Bronze, Silver and Gold) and the KPI data model feeding executive Power BI dashboards.',
        decisions: 'Lossless ingestion of operational files (events and orders) with load metadata; deduplication, strict typing, joins and null, key and range quality checks in Silver; business KPI aggregations in Gold.',
        outcome: 'Reproducible, traceable analytics model delivering consistent metrics directly into Power BI without manual rework.',
        flowSources: 'Sources',
        flowSourcesSub: 'CSV / Ops',
        flowBronzeSub: 'Raw ingest',
        flowSilverSub: 'Quality + SQL',
        flowGoldSub: 'Business KPIs',
        flowBiSub: 'Dashboards',
        colLayer: 'Layer',
        colTable: 'Model table',
        colStatus: 'Status',
        stBronze: 'Ingested',
        stSilver: 'Validated',
        stGold: 'Power BI',
        bronzeTitle: 'Bronze: lossless ingestion',
        bronzeDesc: 'Faithful storage of raw source records in Snowflake with load metadata and full lineage.',
        silverTitle: 'Silver: cleaning and modeling',
        silverDesc: 'Deduplication, strict typing, data quality checks, and unified operational tables.',
        goldTitle: 'Gold: metrics ready for Power BI',
        goldDesc: 'Curated business aggregates, validated KPIs, and interactive executive dashboards.'
      },
      norway: {
        title: 'Macroeconomic resilience of Norway',
        meta: 'Business Administration Thesis · 10/10 Honors · 2026',
        desc: 'Macroeconomic study of the Norwegian economy and the role of its sovereign wealth fund (GPFG) in buffering energy cycles.',
        problem: 'Assess whether Norway’s fiscal strength relies solely on oil and gas revenues or rests on an institutional framework resilient to energy cycles.',
        contribution: 'Compiled and analysed comparative macroeconomic series (2015–2024) covering fiscal balance, productivity, foreign trade and fiscal rules against benchmark economies like Germany.',
        decisions: 'Contrasted general fiscal balance against non-oil structural balance using official World Bank and Norwegian Ministry of Finance data to isolate energy revenues.',
        outcome: 'Awarded 10/10 with Honours in Business Administration and published open-access in the University of Alicante RUA repository.',
        stack: 'Macroeconomics · Data analysis · Economic policy · Strategy',
        ruaLink: 'Read full thesis on RUA ↗',
        chartTitle: 'General fiscal balance vs. non-oil structural balance',
        chartUnit: '% of GDP · 2015–2024 · Thesis Figure 33',
        legendGeneral: 'Norway (general balance)',
        legendNonOil: 'Norway (non-oil structural)',
        legendRef: 'Germany (ref.)',
        chartPeak: '+26.3%',
        findingLabel: 'Key finding',
        findingText: 'The gap between the general balance (+14.1% in 2024) and the non-oil structural balance (−10.3%) reveals that mainland Norway runs a structural deficit, yet the 3% fiscal rule (handlingsregelen) sustainably covers it using sovereign fund returns without issuing debt.',
        chartFoot: 'Source: World Bank (2026) & Norwegian Ministry of Finance (2025).'
      }
    },
    timeline: {
      heading: 'Experience',
      now: 'Now',
      activeBadge: 'Active',
      dxc: {
        role: 'Data Engineering Intern',
        desc: 'Data engineering bootcamp, a Medallion pipeline in Snowflake, and dashboards in Power BI.'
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
        statBiz: 'Business Thesis · Honours'
      }
    },
    about: {
      heading: 'About me',
      bio1: 'I am from Alicante and studied Computer Engineering and Business Administration at the University of Alicante. My projects cover text adaptation, data engineering and economic analysis.',
      bio2: 'I have also been a federated football referee since 2021.',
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
      cvLink: 'CV (PDF) ↓'
    },
    footer: {
      copy: '© 2026 Pablo García Medina',
      location: 'Alicante, Spain'
    }
  }
};
