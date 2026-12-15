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
      subtitle: 'Soy Pablo García Medina, ingeniero informático y graduado en ADE. Desarrollo aplicaciones con inteligencia artificial y construyo pipelines de datos en Snowflake.',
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
        hook: 'Leer sin perder el hilo: ¿qué pasa cuando una sola palabra te frena?',
        meta: 'TFG de Ingeniería Informática · 10/10',
        desc: 'Aplicación web accesible para que una persona con dislexia pueda escuchar una palabra, verla por sílabas con colores o pedir una explicación contextual con IA sin salir del texto.',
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
        caption: 'Interfaz real de DyslexiAssist en producción'
      },
      dxc: {
        duplicate: 'Duplicar el pedido 102',
        deduction: 'en duplicados',
        noDuplicate: 'Sin duplicados',
        raw: 'Suma sin validar',
        clean: 'Ventas verificadas',
        unique: 'El pedido 102 aparece una sola vez. El 103 sigue sin importe y queda fuera de las ventas verificadas.',
        title: 'Pipeline de datos en Snowflake',
        hook: '¿Hemos vendido 420 € o 300 €?',
        meta: 'DXC Technology · 2026',
        desc: 'Un pedido duplicado puede distorsionar un informe ejecutivo. En DXC construí un flujo Medallion en Snowflake que valida los datos antes de llegar a Power BI. Pruébalo con este ejemplo.',
        problem: 'Los datos operacionales llegaban fragmentados y sin estandarizar, dificultando la trazabilidad y obligando a limpiezas manuales antes del reporting.',
        contribution: 'Implementé el flujo completo en Snowflake (Bronze, Silver y Gold) y el modelo de indicadores que alimenta los paneles ejecutivos en Power BI.',
        decisions: 'Ingesta sin pérdida de ficheros operacionales (eventos y pedidos) con metadatos de carga; deduplicación, tipado estricto, cruces y controles de nulidad, claves y rangos en Silver; agregación de KPIs en Gold.',
        example: 'Ejemplo ilustrativo con pedidos ficticios.',
        columns: ['Pedido', 'Canal', 'Importe'],
        metrics: ['Canal', 'Pedidos', 'Ventas'],
        channels: ['Web', 'Tienda'],
        total: 'Ventas totales',
        stages: [
          ['Pedidos originales', 'Se conservan los cinco registros, incluso el pedido repetido y el que llegó sin importe.'],
          ['Pedidos validados', 'Se conserva el primer registro con importe de cada pedido. El 103 queda pendiente de revisión.'],
          ['Ventas por canal', 'Se agrupan los tres pedidos válidos por canal y se suman sus importes.'],
          ['Informe de ventas', 'La web aporta el 60 % de las ventas y la tienda física, el 40 %.']
        ]
      },
      veilrag: {
        current: 'Estoy trabajando en',
        tagline: 'escáner de datos personales sin conexión en Rust',
        view: 'Vista de VeilRAG',
        example: 'Ejemplo de uso de VeilRAG en la terminal',
        meta: 'Proyecto de código abierto',
        status: 'En desarrollo · v0.1',
        hook: '¿Qué datos personales acaban dentro de tu IA?',
        desc: 'Estoy desarrollando una herramienta en Rust para revisar documentos sin conexión antes de enviarlos a una IA. La v1.0 permitirá detectar y sustituir datos personales y claves de API, y verificar qué archivos recibió cada sistema.',
        stack: 'Rust · Privacidad · RGPD · RAG · Seguridad',
        repo: 'Ver repositorio en GitHub',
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
        results: '  Archivos analizados      124   .pdf .docx .xlsx .zip .csv\n  Datos personales         426\n  Financieros               38\n  Categorías art. 9          3\n  Secretos técnicos          7',
        before: 'antes  ',
        after: 'después',
        verified: '✓ 124/124 archivos coinciden (SHA-256)',
        note: 'Ejemplo ilustrativo de la v1.0 con datos ficticios.',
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
        short: 'Noruega',
        year: 'Año',
        title: 'Análisis fiscal de Noruega',
        hook: '¿Y si dejamos fuera el petróleo?',
        meta: 'TFG de ADE · 10/10 con Matrícula de Honor',
        desc: 'Noruega cerró 2024 con superávit. Quise medir cuánto dependía realmente del petróleo comparando diez años de cuentas públicas y el papel de su fondo soberano.',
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
      bio1: 'Estudié Informática y ADE en la Universidad de Alicante. Para enseñar cómo funciona el lector que programé en un TFG, elegí un texto sobre el país que investigué en el otro, Noruega.',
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
      sub: 'Busco un equipo donde trabajar en desarrollo de software, ingeniería de datos o IA aplicada. Si tienes un proyecto en mente, me encantará conocerlo.',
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
      title: 'Data & software engineering with a business mindset.',
      subtitle: 'I’m Pablo García Medina, a computer engineer and business graduate. I develop AI applications and build data pipelines in Snowflake.',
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
        hook: 'Reading without losing your place: what happens when a single word stops you?',
        meta: 'Computer Engineering thesis · 10/10',
        desc: 'Accessible web app that lets readers with dyslexia hear any word, break it into colour-coded syllables, or get an AI explanation in context without leaving the text.',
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
        caption: 'Live DyslexiAssist interface in production'
      },
      dxc: {
        duplicate: 'Duplicate order 102',
        deduction: 'in duplicates',
        noDuplicate: 'No duplicates',
        raw: 'Unverified sum',
        clean: 'Verified sales',
        unique: 'Order 102 appears once. Order 103 still has no amount and is excluded from verified sales.',
        title: 'Snowflake Data Pipeline',
        hook: 'Did we sell €420 or €300?',
        meta: 'DXC Technology · 2026',
        desc: 'A single duplicate order can skew an executive dashboard. At DXC I built a Medallion pipeline in Snowflake to validate operational data before it reaches Power BI. Try it below.',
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
          ['Validated orders', 'The first record with an amount is kept for each order. Order 103 is set aside for review.'],
          ['Sales by channel', 'The three valid orders are grouped by channel and their amounts added up.'],
          ['Sales report', 'Online orders account for 60% of sales and the physical store for 40%.']
        ]
      },
      veilrag: {
        current: 'I’m working on',
        tagline: 'an offline personal data scanner in Rust',
        view: 'VeilRAG view',
        example: 'Example of using VeilRAG in the terminal',
        meta: 'Open source project',
        status: 'In development · v0.1',
        hook: 'What personal data ends up in your AI system?',
        desc: 'I’m building an offline Rust tool to review documents before sending them to an AI system. Version 1.0 will detect and replace personal data and API keys and verify which files each system received.',
        stack: 'Rust · Privacy · GDPR · RAG · Security',
        repo: 'View repository on GitHub',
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
        results: '  Files scanned            124   .pdf .docx .xlsx .zip .csv\n  Personal data            426\n  Financial data            38\n  Article 9 categories       3\n  Technical secrets          7',
        before: 'before ',
        after: 'after  ',
        verified: '✓ 124/124 files match (SHA-256)',
        note: 'Illustrative v1.0 example using fictional data.',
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
        short: 'Norway',
        year: 'Year',
        title: 'Norway Fiscal Analysis',
        hook: 'What if we leave oil out?',
        meta: 'Business thesis · 10/10 with Honours',
        desc: 'Norway ended 2024 with a surplus. I measured how much truly depended on oil by comparing ten years of public accounts and the role of its sovereign wealth fund.',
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
      bio1: 'I studied Computer Engineering and Business at the University of Alicante. The reader I built for one thesis uses an example about Norway, the country I studied for the other.',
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
      sub: 'I’m looking for a team working on software, data engineering or applied AI. If you have a project in mind, I’d love to hear about it.',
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
