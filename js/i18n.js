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
      norwayChart: 'Evolución del saldo público general de Noruega (+14,1 % en 2024) frente a su saldo estructural no petrolero (-10,3 %) y Alemania (-1,7 %) entre 2015 y 2024',
      skills: 'Competencias técnicas y de negocio',
      projectsCarousel: 'Carrusel de proyectos',
      prevProject: 'Proyecto anterior',
      nextProject: 'Proyecto siguiente',
      closeDetails: 'Cerrar detalles del proyecto'
    },
    nav: {
      projects: 'Proyectos',
      experience: 'Trayectoria',
      about: 'Sobre mí',
      contact: 'Contacto'
    },
    hero: {
      title: 'Ingeniería de datos y software con visión de negocio.',
      subtitle: 'Soy Pablo García Medina, ingeniero informático y graduado en ADE. Desarrollo aplicaciones con inteligencia artificial y construyo pipelines de datos en Snowflake.',
      cta: 'Ver proyectos',
      cvCta: 'Descargar CV (PDF)',
      portraitNote: 'Ingeniería Informática y ADE en Alicante'
    },
    projects: {
      heading: 'Proyectos',
      labels: {
        more: 'Detalles del proyecto',
        problem: 'Problema',
        contribution: 'Mi aportación',
        decisions: 'Decisiones técnicas'
      },
      carousel: {
        goTo: 'Ver proyecto',
        kind: 'carrusel',
        slide: 'diapositiva',
        slideOf: 'de'
      },
      dyslexi: {
        cta: 'Probar lector',
        resultValue: '10/10 en el TFG',
        resultContext: ', con la aplicación real desplegada en producción.',
        viewMode: 'Vista de DyslexiAssist',
        tabReader: 'Probar lector',
        tabCapture: 'Captura real',
        tip: 'Elige una palabra subrayada para ver qué significa.',
        fullSize: 'Ampliar captura',
        terms: {
          Noruega: 'País del norte de Europa. Es el protagonista de mi TFG de ADE.',
          ingresos: 'Dinero que recibe una persona, una empresa o un país.',
          petróleo: 'Recurso natural del que se obtienen combustibles como la gasolina.',
          generaciones: 'Grupos de personas que nacen en una misma época.'
        },
        original: 'Original',
        adapted: 'Por sílabas',
        mode: 'Modo de lectura',
        sample: 'No-rue-ga a-ho-rra par-te de sus in-gre-sos del pe-tró-le-o pa-ra las fu-tu-ras ge-ne-ra-cio-nes.',
        title: 'DyslexiAssist',
        hook: 'Pensado para que una palabra difícil no obligue a abandonar la frase.',
        meta: 'TFG de Ingeniería Informática',
        desc: 'Creé un lector para personas con dislexia que permite escuchar una palabra, verla por sílabas o pedir una explicación sin perder el hilo del texto.',
        problem: 'Los textos digitales estándar dificultan la decodificación y el ritmo de lectura en personas con dislexia por la densidad visual y la falta de ayudas integradas.',
        contribution: 'Diseñé y desarrollé la aplicación de extremo a extremo como TFG: lector adaptable, segmentación silábica por colores, lectura en voz alta y explicaciones por palabra.',
        decisions: 'Frontend en React y TypeScript con backend en Python/FastAPI y PostgreSQL, conectado a APIs de IA para explicar palabras en contexto. Empaquetado con Docker, tests automatizados y CI en GitHub Actions.',
        stack: 'React, TypeScript, FastAPI, PostgreSQL, Docker, tests, CI y APIs de IA.',
        demoCta: 'Abrir demo',
        demoAccess: 'Datos de acceso',
        demoUserLabel: 'Usuario:',
        demoPassLabel: 'Contraseña:',
        copy: 'Copiar',
        copied: 'Copiado',
        imageAlt: 'Lector de DyslexiAssist con sílabas por colores y opciones para explicar y escuchar una palabra.',
        caption: 'Interfaz real de DyslexiAssist en producción'
      },
      dxc: {
        title: 'Pipeline en Snowflake',
        meta: 'DXC Technology · Formación, 2026',
        desc: 'Implementé un pipeline completo de formación en Snowflake (Bronze, Silver y Gold) y el modelo de indicadores para paneles en Power BI durante un bootcamp de ingeniería de datos, practicando ingesta, calidad y modelado sobre datos operacionales simulados.',
        stack: 'Snowflake, SQL, Power BI y arquitectura Medallion.',
        flowTitle: 'Arquitectura Medallion',
        flowSubtitle: 'Flujo de datos de formación en Snowflake y Power BI',
        stageBronze: 'Ingesta sin pérdida de eventos y pedidos con metadatos de carga y trazabilidad.',
        stageSilver: 'Deduplicación, tipado estricto, cruces y controles de nulidad, claves y rangos.',
        stageGold: 'Modelo de indicadores de negocio y agregación de KPIs listos para consulta.',
        stageBi: 'Paneles ejecutivos de ejemplo alimentados desde Gold, sin limpiezas manuales previas.'
      },
      veilrag: {
        cta: 'Ver análisis',
        resultValue: '18 archivos sintéticos analizados',
        resultContext: 'en una prueba local sin datos reales.',
        current: 'Estoy trabajando en',
        tagline: 'un escáner de datos personales sin conexión en Rust',
        view: 'Vista de VeilRAG',
        example: 'Ejemplo de uso de VeilRAG en la terminal',
        meta: 'Código abierto',
        status: 'En desarrollo (v0.1)',
        hook: 'Los datos personales se detectan antes de indexar los documentos, no cuando la IA ya los ha leído.',
        desc: 'Desarrollo una herramienta en Rust que detecta datos personales en archivos de texto, CSV y JSON antes de enviarlos a una IA. Todo el análisis se ejecuta en local.',
        stack: 'Rust, privacidad, RGPD, RAG y seguridad.',
        repo: 'GitHub',
        problem: 'Los documentos que alimentan un sistema RAG suelen contener datos personales y secretos que nadie ha revisado. Una vez indexados, pueden aparecer en las respuestas del modelo y es difícil demostrar qué información recibió cada IA.',
        goals: 'Qué hará la v1.0',
        detect: 'Detectar DNI/NIE, CIF, IBAN, NUSS, tarjetas, teléfonos y correos con validación real, además de indicios de datos de salud o afiliación sindical (art. 9 RGPD) y claves de API, tokens y contraseñas.',
        sanitize: 'Sanear los documentos sustituyendo cada dato por un marcador como [DNI_1].',
        verify: 'Verificar con un manifiesto SHA-256, opcionalmente firmado, que lo que llegó a la IA es exactamente lo que se revisó.',
        formats: 'Leer PDF, Word, Excel y ZIP de forma segura, avisando de los archivos que no ha podido analizar.',
        reports: 'Informar desde un panel web local e informes imprimibles.',
        release: 'Distribuirse como un único binario para Linux, Windows y macOS, con SBOM y builds verificables.',
        decisions: 'Núcleo en Rust sin código unsafe, extractores aislados en un proceso aparte con límites de memoria y tiempo, protección contra ZIP bombs, fuzzing, benchmarks públicos de precisión y rendimiento y una política estricta de dependencias.',
        futureTitle: 'Más allá de la v1',
        future: 'Conectores opcionales con Google Drive, SharePoint, Notion y S3 para comprobar qué documentos están indexados de verdad en cada RAG, y un proxy para LLMs y servidores MCP que registre en tiempo real qué datos consulta cada agente.',
        demo: 'Cómo funciona',
        roadmap: 'Hoja de ruta',
        summary: 'Salida en local (v0.1): 0 archivos con error de lectura y 18 hallazgos detectados.',
        note: 'Prueba local con 18 archivos sintéticos. «Files requiring review: 0» indica que todos se pudieron leer por completo (0 ilegibles, no soportados o truncados), no que carezcan de datos sensibles (18 hallazgos).',
        roadmapTitle: 'Hoja de ruta hacia la v1.0',
        engine: 'Motor de detección de DNI, IBAN y tarjetas en texto',
        now: 'Ahora',
        secrets: 'Secretos, saneado y manifiestos verificables',
        docs: 'PDF, Word, Excel y ZIP',
        isolation: 'Aislamiento, fuzzing y benchmarks',
        panel: 'Panel local e informes imprimibles',
        stable: 'Versión estable, firmada y multiplataforma',
        next: 'Después de la v1.0 se prevén conectores en la nube y seguimiento en tiempo real de agentes y MCP.'
      },
      norway: {
        cta: 'Explorar gráfico',
        resultValue: '10/10 con Matrícula de Honor',
        resultContext: ': en 2024, +14,1 % de saldo general frente a −10,3 % sin petróleo (valores aprox.).',
        short: 'Noruega',
        year: 'Año',
        title: 'Análisis fiscal de Noruega',
        hook: 'Sin el petróleo, el superávit de Noruega se convierte en déficit.',
        meta: 'TFG de ADE',
        desc: 'Comparé diez años de cuentas públicas para medir cuánto depende el superávit de Noruega del petróleo y qué papel juega su fondo soberano.',
        problem: 'Determinar si la fortaleza fiscal de Noruega depende solo de los ingresos petroleros o descansa en un marco institucional sostenible a largo plazo.',
        contribution: 'Recopilé y analicé series comparadas (2015–2024) de saldo fiscal, productividad, comercio exterior y reglas fiscales frente a economías de referencia como Alemania.',
        decisions: 'Contraste entre saldo público general y saldo estructural no petrolero usando datos oficiales (Banco Mundial y Ministerio de Finanzas) para aislar el efecto energético.',
        stack: 'Macroeconomía, análisis de datos y política económica.',
        ruaLink: 'Leer TFG',
        chartTitle: 'Saldo público general vs. estructural no petrolero',
        chartUnit: 'Porcentaje del PIB entre 2015 y 2024 (Gráfico 33 del TFG, valores aproximados)',
        legendGeneral: 'Noruega (saldo general)',
        legendNonOil: 'Noruega (estructural no petrolero)',
        legendRef: 'Alemania (ref.)',
        chartPeak: '+26,3%',
        balance: 'Saldo fiscal de Noruega',
        unit: '% del PIB (valores aproximados)',
        general: 'General',
        nonOil: 'Estructural sin petróleo',
        findingText: 'En 2024, Noruega registró un superávit del 14,1 % del PIB. Sin contar el petróleo y tras ajustar por el ciclo económico, el saldo estructural fue del −10,3 %.',
        chartFoot: 'Fuente: Banco Mundial (2026) y Ministerio de Finanzas de Noruega (2025).'
      }
    },
    timeline: {
      heading: 'Trayectoria',
      now: 'Hoy',
      dxc: {
        date: 'Feb–may 2026',
        role: 'Data Engineering Intern',
        desc: 'Desarrollé un pipeline en Snowflake y cuadros de mando en Power BI durante un programa de formación en ingeniería de datos.'
      },
      mediateca: {
        date: 'Sep 2025–feb 2026',
        org: 'Universidad de Alicante',
        role: 'Soporte técnico en Mediateca',
        desc: '400 horas de prácticas dando soporte técnico directo a estudiantes y personal docente en equipamiento y software.'
      },
      referee: {
        date: '2021–hoy',
        role: 'Árbitro de fútbol federado',
        desc: 'Arbitro partidos oficiales en la Comunidad Valenciana desde 2021.'
      }
    },
    education: {
      heading: 'Educación',
      degree: {
        org: 'Universidad de Alicante',
        role: 'Doble Grado en Ingeniería Informática y ADE',
        desc: 'Formación conjunta en desarrollo de software, ingeniería de datos y administración de empresas.',
        grades: 'Saqué un 10 en los dos TFG, y el de ADE además con Matrícula de Honor.'
      },
      erasmus: {
        date: 'Otoño 2024',
        org: 'NTNU · Trondheim, Noruega',
        role: 'Intercambio Erasmus',
        desc: 'Semestre de intercambio en la Norwegian University of Science and Technology (NTNU).'
      }
    },
    about: {
      heading: 'Sobre mí',
      bio1: 'Estudié Informática y ADE en la Universidad de Alicante, con un semestre Erasmus en la NTNU (Trondheim, Noruega). Para enseñar cómo funciona el lector que programé en un TFG, elegí un texto sobre el país que investigué en el otro.',
      bio2: 'Desde 2021 también arbitro partidos de fútbol federado. En el campo he aprendido a decidir bajo presión, explicar mis decisiones y resolver desacuerdos.',
      factLangLabel: 'Idiomas',
      factLangValue: 'Español nativo, inglés (Cambridge C1 Advanced) y alemán A1.',
      factLocationLabel: 'Ubicación',
      factLocationValue: 'Alicante, España · Abierto a reubicación.'
    },
    skills: {
      dataTitle: 'Datos e ingeniería',
      dataBody: 'Python, SQL, Snowflake, Power BI, arquitectura Medallion, pipelines de datos, Machine Learning, APIs de LLM, Docker, Git y CI/CD.',
      csTitle: 'Ingeniería informática',
      csBody: 'React, TypeScript, FastAPI, PostgreSQL, sistemas inteligentes, estructuras de datos y tests automatizados.',
      bizTitle: 'Negocio y finanzas',
      bizBody: 'Dirección estratégica, política económica, análisis macroeconómico y contabilidad financiera.'
    },
    contact: {
      heading: 'Escríbeme en español o en inglés.',
      sub: 'Puedes escribirme si estás formando equipo o si quieres comentar algo sobre VeilRAG o cualquiera de los TFG.',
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
      norwayChart: 'Evolution of Norway general fiscal balance (+14.1% in 2024) vs. non-oil structural balance (-10.3%) and Germany (-1.7%) from 2015 to 2024',
      skills: 'Technical and business skills',
      projectsCarousel: 'Projects carousel',
      prevProject: 'Previous project',
      nextProject: 'Next project',
      closeDetails: 'Close project details'
    },
    nav: {
      projects: 'Projects',
      experience: 'Experience',
      about: 'About',
      contact: 'Contact'
    },
    hero: {
      title: 'Data & software engineering with a business mindset.',
      subtitle: 'I’m Pablo García Medina, a computer engineer and business graduate. I develop AI applications and build data pipelines in Snowflake.',
      cta: 'View projects',
      cvCta: 'Download CV (PDF)',
      portraitNote: 'Computer Engineering & Business in Alicante'
    },
    projects: {
      heading: 'Projects',
      labels: {
        more: 'Project details',
        problem: 'Problem',
        contribution: 'My contribution',
        decisions: 'Key technical decisions'
      },
      carousel: {
        goTo: 'View project',
        kind: 'carousel',
        slide: 'slide',
        slideOf: 'of'
      },
      dyslexi: {
        cta: 'Try reader',
        resultValue: '10/10 thesis grade',
        resultContext: ', with the live app deployed in production.',
        viewMode: 'DyslexiAssist view',
        tabReader: 'Try reader',
        tabCapture: 'App screenshot',
        tip: 'Select an underlined word to see its meaning.',
        fullSize: 'Enlarge screenshot',
        terms: {
          Norway: 'A northern European country and the subject of my business thesis.',
          income: 'Money that a person, business or country receives.',
          oil: 'A natural resource used to make fuels such as petrol.',
          generations: 'Groups of people born around the same time.'
        },
        original: 'Original',
        adapted: 'Syllables',
        mode: 'Reading mode',
        sample: 'Nor-way saves part of its oil in-come for fu-ture gen-er-a-tions.',
        title: 'DyslexiAssist',
        hook: 'Built so that one hard word doesn’t force you to abandon the sentence.',
        meta: 'Computer Engineering thesis',
        desc: 'I built a reader that lets people with dyslexia hear a word, see its syllables in colour or get an explanation without losing their place.',
        problem: 'Standard digital texts hinder decoding and reading rhythm for people with dyslexia due to visual density and the lack of built-in reading aids.',
        contribution: 'Designed and built the application end-to-end as my thesis: adaptive reader, colour-coded syllable segmentation, text-to-speech and per-word explanations.',
        decisions: 'React and TypeScript frontend paired with a Python/FastAPI backend and PostgreSQL, connected to AI APIs for contextual word explanations. Packaged with Docker, automated tests, and GitHub Actions CI.',
        stack: 'React, TypeScript, FastAPI, PostgreSQL, Docker, tests, CI, and AI APIs.',
        demoCta: 'Open live demo',
        demoAccess: 'Login details',
        demoUserLabel: 'Email:',
        demoPassLabel: 'Password:',
        copy: 'Copy',
        copied: 'Copied',
        imageAlt: 'DyslexiAssist reader with colour-coded syllables and options to explain and listen to a word.',
        caption: 'Live DyslexiAssist interface in production'
      },
      dxc: {
        title: 'Snowflake Data Pipeline',
        meta: 'DXC Technology · Training, 2026',
        desc: 'Built an end-to-end training pipeline in Snowflake (Bronze, Silver and Gold) and a KPI model feeding Power BI dashboards during a data engineering bootcamp, practising ingestion, data quality and modelling on simulated operational data.',
        stack: 'Snowflake, SQL, Power BI, and Medallion architecture.',
        flowTitle: 'Medallion architecture',
        flowSubtitle: 'Training data flow across Snowflake and Power BI',
        stageBronze: 'Lossless ingestion of events and orders with load metadata and lineage.',
        stageSilver: 'Deduplication, strict typing, joins, and null, key and range quality checks.',
        stageGold: 'Business KPI aggregations and curated metric tables ready for reporting.',
        stageBi: 'Sample executive dashboards fed directly from Gold without manual cleaning.'
      },
      veilrag: {
        cta: 'View analysis',
        resultValue: '18 synthetic files scanned',
        resultContext: 'in a local test with no real data.',
        current: 'I’m working on',
        tagline: 'an offline personal data scanner in Rust',
        view: 'VeilRAG view',
        example: 'Example of using VeilRAG in the terminal',
        meta: 'Open source',
        status: 'In development (v0.1)',
        hook: 'Personal data is flagged before documents are indexed, not after the AI has already read them.',
        desc: 'I’m building a Rust tool that detects personal data in text, CSV and JSON files before they reach an AI system. All scanning runs locally.',
        stack: 'Rust, privacy, GDPR, RAG, and security.',
        repo: 'GitHub',
        problem: 'Documents fed into a RAG system often contain personal data and secrets that nobody has reviewed. Once indexed, they can appear in model responses, and it can be hard to prove what each system received.',
        goals: 'Plans for v1.0',
        detect: 'Detect and validate Spanish IDs, tax and social security numbers, IBANs, payment cards, phone numbers and emails. Flag possible health or trade union data (GDPR Article 9), API keys, tokens and passwords.',
        sanitize: 'Replace sensitive data with placeholders such as [DNI_1].',
        verify: 'Use an optionally signed SHA-256 manifest to confirm that the files sent to the AI match the reviewed files.',
        formats: 'Read PDF, Word, Excel and ZIP files safely and flag any files that could not be analysed.',
        reports: 'Display results in a local web dashboard and printable reports.',
        release: 'Ship a single binary for Linux, Windows and macOS with an SBOM and verifiable builds.',
        decisions: 'A Rust core without unsafe code, isolated extractors with memory and time limits, ZIP bomb protection, fuzz testing, public accuracy and performance benchmarks and strict dependency controls.',
        futureTitle: 'Beyond v1',
        future: 'Optional Google Drive, SharePoint, Notion and S3 connectors to check which documents each RAG system has indexed, plus a proxy for LLMs and MCP servers to log what data each agent accesses in real time.',
        demo: 'How it works',
        roadmap: 'Roadmap',
        summary: 'Local output (v0.1): 0 unreadable files and 18 PII findings detected.',
        note: 'Local test with 18 synthetic files. "Files requiring review: 0" means every file was fully readable (0 unreadable, unsupported, or truncated), not that it was free of sensitive data (18 findings).',
        roadmapTitle: 'Roadmap to v1.0',
        engine: 'Text scanner for Spanish IDs, IBANs and cards',
        now: 'Now',
        secrets: 'Secrets, sanitisation and verifiable manifests',
        docs: 'PDF, Word, Excel and ZIP',
        isolation: 'Isolation, fuzzing and benchmarks',
        panel: 'Local dashboard and printable reports',
        stable: 'Stable, signed cross-platform release',
        next: 'Plans after v1.0 include cloud connectors and real-time tracing for agents and MCP.'
      },
      norway: {
        cta: 'Explore chart',
        resultValue: '10/10 with Honours',
        resultContext: ': in 2024, +14.1% general balance vs. −10.3% non-oil (approx.).',
        short: 'Norway',
        year: 'Year',
        title: 'Norway Fiscal Analysis',
        hook: 'Without oil, Norway’s surplus turns into a deficit.',
        meta: 'Business thesis',
        desc: 'I compared ten years of public accounts to measure how much Norway’s surplus depends on oil and the role of its sovereign wealth fund.',
        problem: 'Assess whether Norway’s fiscal strength relies solely on oil and gas revenues or rests on an institutional framework resilient to energy cycles.',
        contribution: 'Compiled and analysed comparative macroeconomic series (2015–2024) covering fiscal balance, productivity, foreign trade and fiscal rules against benchmark economies like Germany.',
        decisions: 'Contrasted general fiscal balance against non-oil structural balance using official World Bank and Norwegian Ministry of Finance data to isolate energy revenues.',
        stack: 'Macroeconomics, data analysis, and economic policy.',
        ruaLink: 'Read thesis',
        chartTitle: 'General fiscal balance vs. non-oil structural balance',
        chartUnit: 'Percentage of GDP from 2015 to 2024 (Thesis Figure 33, approximate values)',
        legendGeneral: 'Norway (general balance)',
        legendNonOil: 'Norway (non-oil structural)',
        legendRef: 'Germany (ref.)',
        chartPeak: '+26.3%',
        balance: 'Norway’s fiscal balance',
        unit: '% of GDP (approximate values)',
        general: 'General',
        nonOil: 'Non-oil structural',
        findingText: 'In 2024, Norway recorded a surplus of 14.1% of GDP. Excluding oil revenue and adjusting for the economic cycle, the structural balance was −10.3%.',
        chartFoot: 'Source: World Bank (2026) & Norwegian Ministry of Finance (2025).'
      }
    },
    timeline: {
      heading: 'Experience',
      now: 'Now',
      dxc: {
        date: 'Feb–May 2026',
        role: 'Data Engineering Intern',
        desc: 'Built a Snowflake pipeline and Power BI dashboards during a data engineering bootcamp.'
      },
      mediateca: {
        date: 'Sep 2025–Feb 2026',
        org: 'University of Alicante',
        role: 'Mediateca Support Intern',
        desc: '400-hour internship providing direct technical support for students and university staff across hardware and software workflows.'
      },
      referee: {
        date: '2021–present',
        role: 'Federated Football Referee',
        desc: 'Officiating competitive matches across the Valencian Community since 2021.'
      }
    },
    education: {
      heading: 'Education',
      degree: {
        org: 'University of Alicante',
        role: 'Dual Degree in Computer Engineering and Business Administration',
        desc: 'Combined training in software engineering, data systems, and business administration.',
        grades: 'Both theses scored 10/10, and the business one also earned Honours.'
      },
      erasmus: {
        date: 'Autumn 2024',
        org: 'NTNU · Trondheim, Norway',
        role: 'Erasmus Exchange Semester',
        desc: 'Exchange semester at the Norwegian University of Science and Technology (NTNU).'
      }
    },
    about: {
      heading: 'About me',
      bio1: 'I studied Computer Engineering and Business at the University of Alicante, including an Erasmus semester at NTNU (Trondheim, Norway). The reader I built for one thesis uses an example about the country I studied for the other.',
      bio2: 'I’ve also refereed competitive football since 2021. On the pitch I’ve learned to make decisions under pressure, explain them and resolve disagreements.',
      factLangLabel: 'Languages',
      factLangValue: 'Native Spanish, English (Cambridge C1 Advanced), and German A1.',
      factLocationLabel: 'Location',
      factLocationValue: 'Alicante, Spain · Open to relocation.'
    },
    skills: {
      dataTitle: 'Data and engineering',
      dataBody: 'Python, SQL, Snowflake, Power BI, Medallion Architecture, Data Pipelines, Machine Learning, LLM APIs, Docker, Git, and CI/CD.',
      csTitle: 'Computer science',
      csBody: 'React, TypeScript, FastAPI, PostgreSQL, intelligent systems, data structures, and automated testing.',
      bizTitle: 'Business and finance',
      bizBody: 'Strategic management, economic policy, macroeconomic analysis, and financial accounting.'
    },
    contact: {
      heading: 'Write to me in Spanish or English.',
      sub: 'You can write to me if you’re building a team or want to talk about VeilRAG or either thesis.',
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
