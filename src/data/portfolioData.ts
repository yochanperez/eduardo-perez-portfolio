import type { PortfolioLocale } from '../types/portfolio';

export const CV_FILE_PATH = '/CV_Eduardo_Perez_2026.pdf';
export const AVATAR_FILE_PATH = '/avatar.jpg';

export const PORTFOLIO_DATA: { es: PortfolioLocale; en: PortfolioLocale } = {
  es: {
    nav: {
      about: 'Perfil',
      projects: 'Arquitectura & Proyectos',
      experience: 'QA & Experiencia',
      skills: 'Matriz Stack',
      credentials: 'Ponencias & Cert.',
      education: 'Educación',
      contact: 'Contacto'
    },
    hero: {
      badge: 'Disponible para oportunidades Full-Stack & QA',
      name: 'Eduardo Yoshihiko Pérez Iwanaga',
      role: 'Desarrollador de Software Full-Stack | Backend & Aseguramiento de Calidad (QA)',
      location: 'Quito, Ecuador',
      summary:
        'Estudiante de Desarrollo de Software en la Universidad UTE, enfocado en el desarrollo Full-Stack y el Aseguramiento de Calidad (QA). Especializado en la construcción de arquitecturas backend escalables con NestJS y Python (FastAPI/Django), desarrollo frontend moderno con React y TypeScript, gestión de bases de datos relacionales y documentales (PostgreSQL y MongoDB), automatización de pruebas y despliegue continuo en servidores Linux.',
      ctaProjects: 'Explorar Arquitectura',
      ctaCv: 'Descargar CV (PDF)',
      ctaTerminal: 'Abrir Terminal (Ctrl+K)',
      ctaCopy: 'Copiar Correo',
      ctaCopied: 'Correo Copiado'
    },
    projects: {
      title: 'Explorador Interactivo de Proyectos en Producción',
      subtitle:
        'Haz clic en cada nodo de la arquitectura para inspeccionar el flujo de datos, decisiones técnicas y despliegue en servidores Linux.',
      viewLive: 'Visitar Sitio en Vivo',
      clickNodeHint: 'Selecciona un nodo del diagrama para ver los detalles técnicos de esa capa:',
      items: [
        {
          id: 'pixelstore',
          name: 'PixelStore — Plataforma E-Commerce Full-Stack',
          url: 'https://pixeltech.uaeftt-ute.site',
          domain: 'pixeltech.uaeftt-ute.site',
          screenshot: '/pixelstore.jpg',
          category: 'Full-Stack · Persistencia Políglota · IA',
          shortDesc:
            'Arquitectura modular de comercio electrónico con persistencia políglota (PostgreSQL + MongoDB), autenticación OAuth 2.0, pagos con PayPal y comparador inteligente impulsado por Google Gemini.',
          highlights: [
            'Desarrollo de arquitectura modular con persistencia políglota utilizando TypeScript, NestJS, React, PostgreSQL y MongoDB.',
            'Integración de autenticación OAuth 2.0, pasarela de pagos PayPal y comparador inteligente impulsado por Google Gemini.',
            'Implementación de pipelines CI/CD con GitHub Actions y despliegue automatizado en servidor Linux VPS con PM2 y Nginx.'
          ],
          nodes: [
            {
              id: 'ps-frontend',
              label: 'Frontend SPA',
              tech: 'React + TypeScript',
              role: 'Capa de Presentación',
              description:
                'Interfaz de comercio electrónico modular tipada con TypeScript para exploración de catálogo, flujo de compra y visualización del comparador inteligente.',
              flow: 'Cliente Web ↔ API RESTful (HTTPS / JSON)'
            },
            {
              id: 'ps-backend',
              label: 'API & Seguridad',
              tech: 'NestJS + OAuth 2.0 + PayPal',
              role: 'Núcleo de Negocio',
              description:
                'Arquitectura modular en NestJS que gestiona autenticación delegada con OAuth 2.0, reglas comerciales, logística integrada y procesamiento de pagos con PayPal.',
              flow: 'React Client → NestJS Controllers/Services → Servicios Externos & BD'
            },
            {
              id: 'ps-data',
              label: 'Persistencia Políglota',
              tech: 'PostgreSQL + MongoDB',
              role: 'Almacenamiento Híbrido',
              description:
                'Combinación de PostgreSQL para integridad transaccional (usuarios, órdenes y pagos) con MongoDB para estructuras flexibles de catálogo y atributos variables.',
              flow: 'NestJS Repositories ↔ PostgreSQL (Relacional) + MongoDB (Documental)'
            },
            {
              id: 'ps-ai',
              label: 'Comparador Inteligente',
              tech: 'Google Gemini API',
              role: 'Procesamiento Inteligente',
              description:
                'Módulo de comparación asistida por Google Gemini que analiza especificaciones técnicas de productos para facilitar decisiones de compra.',
              flow: 'Selección de Productos → NestJS AI Service → Google Gemini → Respuesta Estructurada'
            },
            {
              id: 'ps-devops',
              label: 'CI/CD & Linux VPS',
              tech: 'GitHub Actions + Nginx + PM2',
              role: 'Despliegue Continuo',
              description:
                'Automatización de integración y entrega continua mediante GitHub Actions hacia servidor Linux VPS administrado con PM2 y proxy inverso Nginx.',
              flow: 'Git Push → GitHub Actions Pipeline → Linux VPS (PM2 + Nginx)'
            }
          ],
          tags: [
            'TypeScript',
            'NestJS',
            'React',
            'PostgreSQL',
            'MongoDB',
            'OAuth 2.0',
            'PayPal',
            'Google Gemini',
            'GitHub Actions',
            'PM2',
            'Nginx',
            'Linux (Ubuntu/Mint)'
          ]
        },
        {
          id: 'yozenspa',
          name: 'Yözen Spa — Plataforma Web Comercial y Gestión Operativa',
          url: 'https://yozens.shop',
          domain: 'yozens.shop',
          screenshot: '/yozenspa.jpg',
          category: 'Web Corporativa · Cloud & Automatización',
          shortDesc:
            'Plataforma web corporativa en producción sobre Ubuntu VPS con Nginx, SSL y Cloudflare, optimizada con SEO local y atención automatizada mediante asistente virtual.',
          highlights: [
            'Desarrollo y despliegue en producción de plataforma web corporativa sobre Ubuntu VPS con Nginx, SSL y Cloudflare.',
            'Implementación de estrategia SEO local y automatización de atención al cliente mediante asistente virtual.'
          ],
          nodes: [
            {
              id: 'yz-web',
              label: 'Plataforma Comercial',
              tech: 'HTML5 + CSS3 + Web Corporativa',
              role: 'Presencia Digital & Operación',
              description:
                'Sitio comercial diseñado para conversión de servicios, presentación de catálogo operativo y captación de clientes locales.',
              flow: 'Visitante → Cloudflare Edge → Plataforma Web Yözen Spa'
            },
            {
              id: 'yz-assistant',
              label: 'Asistente Virtual',
              tech: 'Automatización de Atención',
              role: 'Soporte Automatizado',
              description:
                'Flujo automatizado de atención al cliente para responder consultas frecuentes y agilizar la gestión operativa del negocio.',
              flow: 'Consulta Cliente → Asistente Virtual → Respuesta / Gestión Operativa'
            },
            {
              id: 'yz-seo',
              label: 'SEO Local',
              tech: 'Optimización Web & Posicionamiento',
              role: 'Visibilidad Orgánica',
              description:
                'Estrategia técnica de SEO local orientada a búsquedas geolocalizadas y rendimiento de carga.',
              flow: 'Motores de Búsqueda → Metadatos & Estructura Semántica → Tráfico Orgánico'
            },
            {
              id: 'yz-infra',
              label: 'Infraestructura Cloud',
              tech: 'Ubuntu VPS + Nginx + SSL + Cloudflare',
              role: 'Seguridad & Disponibilidad',
              description:
                'Servidor Ubuntu VPS endurecido con proxy inverso Nginx, certificados SSL y protección DNS/CDN mediante Cloudflare.',
              flow: 'Internet → Cloudflare (DNS/SSL) → Nginx Reverse Proxy → Ubuntu VPS'
            }
          ],
          tags: [
            'Linux (Ubuntu/Mint)',
            'Nginx',
            'SSL',
            'Cloudflare',
            'SEO Local',
            'Asistente Virtual',
            'HTML5',
            'CSS3'
          ]
        },
        {
          id: 'devarcade',
          name: 'Dev Arcade — Plataforma PWA & Android TWA de Minijuegos',
          url: 'https://dev-arcade-eight.vercel.app',
          domain: 'dev-arcade-eight.vercel.app',
          screenshot: '/devarcade.jpg',
          category: 'PWA · Android TWA · Canvas & Audio',
          shortDesc:
            'Colección interactiva de 6 minijuegos casuales (Wordle, Buscaminas, Neon Snake, Gem Crush, Cyber Dash y Neon Blocks) inspirada en el Menú de Canales de Wii, desplegada como PWA offline y empaquetada para Android.',
          highlights: [
            'Desarrollo de 6 motores de juego independientes en React, TypeScript y Canvas HTML5 con persistencia local de récords.',
            'Configuración de Progressive Web App (Service Worker, manifest) y verificación Digital Asset Links (assetlinks.json) para Trusted Web Activity en Android.',
            'Sistema híbrido de audio con reproductor de pistas personalizadas y sintetizador de efectos retro mediante Web Audio API.'
          ],
          nodes: [
            {
              id: 'da-hub',
              label: 'Menú de Canales',
              tech: 'React + TypeScript + Vite',
              role: 'Navegación & UI Modular',
              description:
                'Interfaz tipo consola con navegación por teclado, tacto y ratón, vistas previas animadas y arquitectura modular por canal.',
              flow: 'Usuario → HomeHub (Teclado / Touch) → Carga Dinámica de Canal'
            },
            {
              id: 'da-engines',
              label: 'Motores de Juego',
              tech: 'HTML5 Canvas + Algoritmos 2D',
              role: 'Lógica & Física',
              description:
                'Implementación desde cero de física de plataformas (Cyber Dash), rotación de matrices (Neon Blocks), cascadas Match-3 (Gem Crush) y colisiones.',
              flow: 'Game Loop (requestAnimationFrame) → Detección de Colisiones → Estado & Récords'
            },
            {
              id: 'da-audio',
              label: 'Motor de Audio Híbrido',
              tech: 'HTML5 Audio + Web Audio API',
              role: 'Experiencia Sonora',
              description:
                'Combinación de pistas musicales de fondo por canal con síntesis procedural de efectos de sonido de baja latencia.',
              flow: 'Evento de Juego → BgmPlayer (MP3) + Web Audio Synthesizer'
            },
            {
              id: 'da-pwa',
              label: 'PWA & Android TWA',
              tech: 'Service Worker + Digital Asset Links',
              role: 'Distribución Multiplataforma',
              description:
                'Instalable como app nativa en escritorio y Android a pantalla completa mediante verificación criptográfica SHA-256 en Vercel.',
              flow: 'Vercel Edge → Service Worker (Offline) → Android TWA (.aab)'
            }
          ],
          tags: [
            'TypeScript',
            'React',
            'Vite',
            'HTML5',
            'CSS3',
            'PWA',
            'Web Audio API',
            'Android TWA'
          ]
        },
        {
          id: 'sentinel',
          name: 'Uptime Sentinel — Monitor HTTP & Auditoría de Certificados SSL',
          url: 'https://github.com/yochanperez/uptime-sentinel',
          domain: 'github.com/yochanperez/uptime-sentinel',
          screenshot: '',
          category: 'FastAPI · Observabilidad · QA & CI',
          shortDesc:
            'Panel de observabilidad Full-Stack construido con Python (FastAPI) y React + TypeScript para auditar en paralelo disponibilidad HTTP, latencia de red y vigencia de certificados TLS/SSL en producción.',
          highlights: [
            'Auditoría asíncrona paralela mediante asyncio.gather y httpx.AsyncClient sin bloquear el servidor.',
            'Inspección directa de sockets TLS/SSL para calcular días restantes antes del vencimiento y entidad emisora.',
            'Suite de pruebas automatizadas de contratos API con Pytest y pipeline de integración continua en GitHub Actions.'
          ],
          nodes: [
            {
              id: 'us-frontend',
              label: 'Dashboard React',
              tech: 'React + TypeScript + Vite',
              role: 'Visualización en Tiempo Real',
              description:
                'Interfaz reactiva con semáforos de estado, barras proporcionales de latencia en milisegundos, auto-refresco cada 60s y gestión de URLs.',
              flow: 'Dashboard React → GET /api/audit → Renderizado de Métricas'
            },
            {
              id: 'us-api',
              label: 'API Asíncrona',
              tech: 'Python + FastAPI + Pydantic',
              role: 'Orquestación & Contratos',
              description:
                'Endpoints RESTful tipados con validación estricta de URLs mediante Pydantic y ejecución concurrente de auditorías.',
              flow: 'FastAPI Router → asyncio.gather() → Respuesta JSON Validada'
            },
            {
              id: 'us-ssl',
              label: 'Inspector SSL & Red',
              tech: 'Python ssl + socket + httpx',
              role: 'Auditoría de Infraestructura',
              description:
                'Conexión TLS al puerto 443 para extraer fecha notAfter del certificado y medición de latencia HTTP con perf_counter.',
              flow: 'Socket TLS (443) + HTTP GET → Cálculo de Días SSL & Latencia (ms)'
            },
            {
              id: 'us-ci',
              label: 'QA & CI/CD Pipeline',
              tech: 'Pytest + GitHub Actions + Nginx',
              role: 'Calidad & Despliegue',
              description:
                'Pruebas unitarias y de integración de endpoints con TestClient/Pytest ejecutadas en cada push y preparadas para despliegue detrás de Nginx + PM2.',
              flow: 'Git Push → GitHub Actions (Pytest + Build) → Ubuntu VPS (PM2 + Nginx)'
            }
          ],
          tags: [
            'Python',
            'FastAPI',
            'TypeScript',
            'React',
            'Pytest',
            'GitHub Actions',
            'Nginx',
            'PM2',
            'Linux (Ubuntu/Mint)'
          ]
        },
        {
          id: 'contractauditor',
          name: 'API Contract Auditor — CLI de QA para Esquemas OpenAPI',
          url: 'https://github.com/yochanperez/api-contract-auditor',
          domain: 'github.com/yochanperez/api-contract-auditor',
          screenshot: '',
          category: 'Python · QA Automation · OpenAPI & CI',
          shortDesc:
            'Herramienta de línea de comandos en Python para QA Automation que descubre endpoints desde especificaciones OpenAPI (/openapi.json), valida contratos HTTP, mide latencia y audita cabeceras de seguridad.',
          highlights: [
            'Descubrimiento automático de rutas deterministas a partir de esquemas OpenAPI y exportación de reportes en JSON.',
            'Auditoría de cabeceras defensivas HTTP (Strict-Transport-Security, X-Content-Type-Options, X-Frame-Options).',
            'Pruebas unitarias y de integración aisladas sin red con Pytest + httpx.MockTransport y bloqueo de fallos en GitHub Actions.'
          ],
          nodes: [
            {
              id: 'ca-parser',
              label: 'Parser OpenAPI',
              tech: 'Python + JSON Schema',
              role: 'Descubrimiento de Contratos',
              description:
                'Analiza el documento /openapi.json expuesto por FastAPI o NestJS y filtra rutas GET deterministas listas para verificación.',
              flow: 'GET /openapi.json → Filtro de Rutas → Cola de Auditoría'
            },
            {
              id: 'ca-core',
              label: 'Motor HTTP & Seguridad',
              tech: 'httpx + Security Headers',
              role: 'Validación de Contratos',
              description:
                'Ejecuta peticiones HTTP midiendo latencia en milisegundos, códigos de estado y presencia de cabeceras de endurecimiento.',
              flow: 'Cliente httpx → Endpoints API → Validación HTTP & Cabeceras'
            },
            {
              id: 'ca-cli',
              label: 'CLI & Reportes CI/CD',
              tech: 'argparse + Exit Codes + JSON',
              role: 'Integración en Pipelines',
              description:
                'Exporta reportes estructurados (--json-out) y devuelve código de salida 1 ante fallos para detener despliegues en CI/CD.',
              flow: 'AuditReport → Consola / JSON → Exit Code (0 / 1)'
            },
            {
              id: 'ca-qa',
              label: 'Suite Pytest Mocked',
              tech: 'Pytest + httpx.MockTransport + GitHub Actions',
              role: 'Calidad Automatizada',
              description:
                'Batería de pruebas deterministas sin dependencia de red externa ejecutada automáticamente en cada push.',
              flow: 'Git Push → GitHub Actions → Pytest (MockTransport)'
            }
          ],
          tags: [
            'Python',
            'APIs RESTful',
            'Pruebas Unitarias y Funcionales',
            'GitHub Actions',
            'Linux (Ubuntu/Mint)'
          ]
        },
        {
          id: 'portauditor',
          name: 'Port Security Auditor — Escáner Concurrente & Fingerprinting',
          url: 'https://github.com/yochanperez/port-security-auditor',
          domain: 'github.com/yochanperez/port-security-auditor',
          screenshot: '',
          category: 'Python · Ciberseguridad · Hardening Linux',
          shortDesc:
            'Herramienta CLI en Python puro (socket + ThreadPoolExecutor) para auditoría defensiva de superficie de ataque en servidores Linux, captura de banners y clasificación de riesgos.',
          highlights: [
            'Escaneo TCP concurrente de alta velocidad mediante ThreadPoolExecutor sin dependencias externas de terceros.',
            'Banner grabbing sobre SSH, HTTP y bases de datos para detectar versiones obsoletas o servicios expuestos por error.',
            'Clasificación de hallazgos por severidad (INFO a CRITICAL) con recomendaciones de hardening y pruebas con sockets reales en Pytest.'
          ],
          nodes: [
            {
              id: 'pa-scanner',
              label: 'Motor Concurrente TCP',
              tech: 'Python socket + ThreadPoolExecutor',
              role: 'Exploración de Puertos',
              description:
                'Evalúa puertos críticos o rangos personalizados en paralelo mediante hilos con control estricto de timeouts.',
              flow: 'Target Host → Pool de Hilos TCP → Detección de Puertos Abiertos'
            },
            {
              id: 'pa-banner',
              label: 'Banner Grabbing',
              tech: 'TCP Payloads + Fingerprinting',
              role: 'Identificación de Servicios',
              description:
                'Inspecciona respuestas iniciales de servicios (OpenSSH, servidores web, motores SQL/NoSQL) para identificar versiones.',
              flow: 'Socket Abierto → Lectura de Banner → Análisis de Versión'
            },
            {
              id: 'pa-risk',
              label: 'Motor de Riesgo & Hardening',
              tech: 'Severity Rules + JSON Report',
              role: 'Remediación Defensiva',
              description:
                'Asigna nivel de riesgo (CRITICAL, HIGH, MEDIUM, LOW) y sugiere medidas de firewall, binding local o cifrado TLS.',
              flow: 'Hallazgo → Clasificación de Severidad → Guía de Hardening'
            },
            {
              id: 'pa-qa',
              label: 'Pruebas con Sockets Reales',
              tech: 'Pytest + Loopback Sockets + GitHub Actions',
              role: 'Verificación CI',
              description:
                'Levanta servidores TCP efímeros en 127.0.0.1 durante Pytest para validar la detección exacta de puertos abiertos.',
              flow: 'Pytest → Socket Efímero Local → Validación de Escaneo'
            }
          ],
          tags: [
            'Python',
            'Linux (Ubuntu/Mint)',
            'Pruebas Unitarias y Funcionales',
            'GitHub Actions'
          ]
        },
        {
          id: 'linux-jarvis-copilot',
          name: 'Linux J.A.R.V.I.S. Copilot — Asistente de Voz y Automatización OS',
          url: 'https://github.com/yochanperez/linux-jarvis-copilot',
          domain: 'github.com/yochanperez/linux-jarvis-copilot',
          screenshot: '',
          category: 'Python · Google Gemini · Voice AI · Linux',
          shortDesc:
            'Asistente de voz y automatización local para escritorios Linux (Linux Mint / PipeWire) impulsado por Google Gemini con Function Calling, síntesis de voz neural en español (edge-tts) y enrutamiento local de respaldo.',
          highlights: [
            'Captura de audio con SpeechRecognition y respuesta hablada neural en español mediante edge-tts + mpg123.',
            'Integración con Google GenAI SDK (Function Calling) para controlar servicios systemd, apps, volumen, capturas y métricas.',
            'Enrutador local determinístico con alias fonéticos como respaldo inmediato ante picos de red o límites de cuota API.'
          ],
          nodes: [
            {
              id: 'ljc-voice',
              label: 'Interfaz de Voz (STT / TTS)',
              tech: 'SpeechRecognition + edge-tts + PipeWire',
              role: 'Entrada y Síntesis Neural',
              description:
                'Activación por atajo global en Linux Mint Cinnamon con calibración de micrófono y reproducción neural en español.',
              flow: 'Atajo Global → Micrófono (STT) → Texto → Respuesta Hablada (TTS)'
            },
            {
              id: 'ljc-brain',
              label: 'Cerebro Gemini + Fallback Local',
              tech: 'Python 3.14 + Google GenAI SDK',
              role: 'Planificación & Tolerancia a Fallos',
              description:
                'Interpreta órdenes en lenguaje natural mediante Function Calling o conmuta en milisegundos al enrutador local.',
              flow: 'Orden → Gemini Function Calling (o Router Local) → Selección de Acción'
            },
            {
              id: 'ljc-actions',
              label: 'Controlador de Sistema Linux',
              tech: 'systemd + subprocess + psutil',
              role: 'Automatización del Escritorio',
              description:
                'Gestiona servicios (PostgreSQL, MongoDB, Docker, Nginx), abre proyectos/apps, controla volumen y monitorea recursos.',
              flow: 'Tool Call → Ejecución OS Segura → Confirmación Verbal'
            },
            {
              id: 'ljc-qa',
              label: 'Suite de Pruebas y CI',
              tech: 'Pytest + GitHub Actions',
              role: 'Verificación Automatizada',
              description:
                'Pruebas unitarias con mocks sobre acciones del sistema operativo y enrutamiento local sin efectos secundarios.',
              flow: 'Push → GitHub Actions → Pytest Suite'
            }
          ],
          tags: [
            'Python',
            'Linux (Ubuntu/Mint)',
            'Pruebas Unitarias y Funcionales',
            'GitHub Actions'
          ]
        },
        {
          id: 'linux-jarvis-copilot',
          name: 'Linux J.A.R.V.I.S. Copilot — Voice & OS Desktop Automation Assistant',
          url: 'https://github.com/yochanperez/linux-jarvis-copilot',
          domain: 'github.com/yochanperez/linux-jarvis-copilot',
          screenshot: '',
          category: 'Python · Google Gemini · Voice AI · Linux',
          shortDesc:
            'Local voice and desktop automation assistant for Linux (Linux Mint / PipeWire) powered by Google Gemini Function Calling, neural Spanish speech synthesis (edge-tts), and an instant offline rule-based fallback.',
          highlights: [
            'Voice capture via SpeechRecognition paired with neural Spanish speech synthesis using edge-tts and mpg123.',
            'Google GenAI SDK Function Calling integration to manage systemd services, apps, volume, screenshots, and hardware metrics.',
            'Deterministic local router with phonetic aliases providing zero-latency fallback during API quota or network limits.'
          ],
          nodes: [
            {
              id: 'ljc-voice',
              label: 'Voice Interface (STT / TTS)',
              tech: 'SpeechRecognition + edge-tts + PipeWire',
              role: 'Audio Input & Neural Speech',
              description:
                'Global desktop shortcut trigger on Linux Mint Cinnamon with microphone calibration and neural voice playback.',
              flow: 'Global Shortcut → Microphone (STT) → Prompt → Spoken Reply (TTS)'
            },
            {
              id: 'ljc-brain',
              label: 'Gemini Brain + Local Fallback',
              tech: 'Python 3.14 + Google GenAI SDK',
              role: 'Intent Routing & Resilience',
              description:
                'Resolves natural-language commands via Function Calling or fails over immediately to local phonetic rules.',
              flow: 'Command → Gemini Function Calling (or Local Router) → Action Dispatch'
            },
            {
              id: 'ljc-actions',
              label: 'Linux OS Action Controller',
              tech: 'systemd + subprocess + psutil',
              role: 'Desktop & Service Automation',
              description:
                'Controls services (PostgreSQL, MongoDB, Docker, Nginx), launches apps/projects, adjusts audio, and reads telemetry.',
              flow: 'Tool Call → Safe OS Execution → Spoken Confirmation'
            },
            {
              id: 'ljc-qa',
              label: 'Test Suite & CI Pipeline',
              tech: 'Pytest + GitHub Actions',
              role: 'Automated Verification',
              description:
                'Mocked unit tests validating OS commands and local rule routing safely on every commit.',
              flow: 'Push → GitHub Actions → Pytest Suite'
            }
          ],
          tags: [
            'Python',
            'Linux (Ubuntu/Mint)',
            'Unit & Functional Testing',
            'GitHub Actions'
          ]
        },
        {
          id: 'jarvis',
          name: 'Dev J.A.R.V.I.S. — Orquestador de Agentes con Function Calling',
          url: 'https://github.com/yochanperez/dev-jarvis-agent',
          domain: 'github.com/yochanperez/dev-jarvis-agent',
          screenshot: '',
          category: 'Google Gemini API · FastAPI · AI Agents',
          shortDesc:
            'Orquestador autónomo inspirado en arquitecturas tipo HuggingGPT/JARVIS construido con Python (FastAPI), Google GenAI SDK (Function Calling) y React + TypeScript para ejecutar diagnósticos técnicos con trazabilidad paso a paso.',
          highlights: [
            'Bucle de Function Calling con Google Gemini para seleccionar y encadenar herramientas de red, HTTP/SSL y GitHub API.',
            'Trazabilidad transparente en React + TypeScript mostrando argumentos invocados y respuestas JSON de cada herramienta.',
            'Modo fallback local sin dependencias externas y suite de pruebas automatizadas con Pytest + GitHub Actions.'
          ],
          nodes: [
            {
              id: 'jv-ui',
              label: 'Consola HUD React',
              tech: 'React 19 + TypeScript + Vite',
              role: 'Interfaz & Trazabilidad',
              description:
                'Consola interactiva con prompts rápidos, síntesis de respuesta del modelo y tarjetas de inspección de llamadas a herramientas.',
              flow: 'Prompt Usuario → POST /api/chat → Respuesta + Panel de Trazas'
            },
            {
              id: 'jv-brain',
              label: 'Orquestador Gemini',
              tech: 'Python + Google GenAI SDK',
              role: 'Planificación & Function Calling',
              description:
                'Gestiona el ciclo multi-turno entre el LLM y el registro de funciones hasta completar el diagnóstico técnico.',
              flow: 'Gemini Model → FunctionCall → FunctionResponse → Síntesis Final'
            },
            {
              id: 'jv-tools',
              label: 'Toolbox Técnico',
              tech: 'httpx + socket + ssl + GitHub API',
              role: 'Ejecución de Herramientas',
              description:
                'Herramientas tipadas para auditar certificados SSL, consultar repositorios de GitHub, probar puertos TCP e inspeccionar el host.',
              flow: 'Tool Registry → Ejecución Determinista → Payload JSON'
            },
            {
              id: 'jv-qa',
              label: 'Contratos & CI',
              tech: 'Pydantic + Pytest + GitHub Actions',
              role: 'Calidad & Validación',
              description:
                'Validación estricta de esquemas de entrada/salida y pruebas de integración del orquestador en cada push.',
              flow: 'Git Push → GitHub Actions → Pytest + TypeScript Build'
            }
          ],
          tags: [
            'Python',
            'FastAPI',
            'TypeScript',
            'React',
            'Pruebas Unitarias y Funcionales',
            'GitHub Actions'
          ]
        },
      ]
    },
    experience: {
      title: 'Experiencia Profesional & Simulador de Suite QA',
      subtitle:
        'Durante mi pasantía en OpenLAB (Sep. 2025 – Feb. 2026) aseguré la calidad de software mediante pruebas unitarias en Odoo y automatización E2E con Cypress.',
      simulatorTitle: 'Simulador Interactivo de Ejecución QA (OpenLAB / EPMSA)',
      simulatorSubtitle:
        'Ejecuta una demostración interactiva de los flujos de validación unitaria y funcional E2E aplicados en mi rol de QA.',
      runSuite: 'Ejecutar Suite de Pruebas',
      runningSuite: 'Ejecutando pruebas...',
      resetSuite: 'Reiniciar',
      suiteReady: 'Listo para ejecutar 4 escenarios de verificación (Odoo Unit + Cypress E2E).',
      suitePassed: 'Suite completada: 4/4 pruebas verificadas sin errores.',
      testCases: [
        {
          id: 'UNIT-01',
          runner: 'Odoo Unit Test',
          name: 'Validación de reglas e integridad de lógica de negocio en módulo Odoo',
          detail: 'Verificación aislada de métodos de modelo, restricciones de campos y cálculo de estados.'
        },
        {
          id: 'UNIT-02',
          runner: 'Odoo Unit Test',
          name: 'Control de excepciones y consistencia de registros transaccionales',
          detail: 'Comprobación de manejo de entradas inválidas y rollback limpio ante fallos de validación.'
        },
        {
          id: 'E2E-01',
          runner: 'Cypress E2E',
          name: 'Flujo funcional completo de autenticación y navegación de usuario',
          detail: 'Automatización en navegador real verificando renderizado, permisos de vista y tiempos de respuesta.'
        },
        {
          id: 'E2E-02',
          runner: 'Cypress E2E',
          name: 'Detección temprana de regresiones en formularios críticos del sistema',
          detail: 'Aserciones sobre DOM, peticiones XHR/Fetch y mensajes de confirmación de extremo a extremo.'
        }
      ],
      items: [
        {
          role: 'Pasante de Aseguramiento de Calidad (QA) y Desarrollo',
          company: 'OpenLAB',
          projectContext: 'Proyecto EPMSA',
          period: 'Sep. 2025 – Feb. 2026',
          location: 'Quito, Ecuador',
          bullets: [
            'Diseño y ejecución de pruebas unitarias en entornos Odoo, garantizando la integridad de la lógica de negocio.',
            'Automatización de pruebas funcionales utilizando Cypress, optimizando la detección temprana de errores.',
            'Soporte técnico en desarrollo, depuración y mantenimiento de soluciones de software.'
          ],
          tags: [
            'Cypress',
            'Pruebas Unitarias y Funcionales',
            'Odoo',
            'Python',
            'Git / GitLab'
          ]
        }
      ]
    },
    skills: {
      title: 'Matriz Interactiva de Habilidades Técnicas',
      subtitle:
        'Filtra por categoría o haz clic en cualquier tecnología para ver dónde la he aplicado (proyectos en producción o experiencia QA).',
      clearSelection: 'Limpiar selección',
      selectedTechPrefix: 'Aplicado en:',
      generalStackLabel: 'Parte del stack técnico verificado en CV',
      tabs: [
        { id: 'all', label: 'Todo el Stack' },
        { id: 'backend', label: 'Backend & APIs' },
        { id: 'frontend', label: 'Frontend' },
        { id: 'databases', label: 'Bases de Datos' },
        { id: 'devops', label: 'QA, DevOps & Cloud' }
      ],
      categories: [
        {
          id: 'backend',
          title: 'Backend & APIs',
          description: 'Diseño de servicios modulares, autenticación segura e integración de APIs.',
          items: ['TypeScript', 'NestJS', 'Python', 'FastAPI', 'Django', 'APIs RESTful', 'OAuth 2.0']
        },
        {
          id: 'frontend',
          title: 'Frontend',
          description: 'Interfaces web modernas, reactivas y enfocadas en rendimiento.',
          items: ['React', 'HTML5', 'CSS3', 'Vite']
        },
        {
          id: 'databases',
          title: 'Bases de Datos',
          description: 'Modelado relacional y documental, consultas y optimización.',
          items: ['PostgreSQL', 'MongoDB']
        },
        {
          id: 'devops',
          title: 'QA, DevOps & Cloud',
          description: 'Automatización de pruebas, contenedores, servidores Linux y CI/CD.',
          items: [
            'Cypress',
            'Pruebas Unitarias y Funcionales',
            'Linux (Ubuntu/Mint)',
            'Nginx',
            'PM2',
            'Docker',
            'GitHub Actions',
            'Git / GitLab'
          ]
        }
      ]
    },
    credentials: {
      title: 'Ponencias Científicas y Certificaciones',
      subtitle: 'Divulgación académica y credenciales técnicas verificables con copia rápida de ID.',
      copyId: 'Copiar ID',
      copiedId: 'ID Copiado',
      items: [
        {
          type: 'Ponencia Oral Internacional',
          title: 'Ponente — III Simposio Internacional de Ciencia Abierta 2026',
          detail:
            'Ponencia oral: «PixelStore: Una arquitectura modular de comercio electrónico con procesamiento inteligente para la gestión comercial y logística integrada».',
          credentialLabel: 'Credencial',
          credentialValue: 'CERT-2026-0403',
          date: 'Nov. 2026'
        },
        {
          type: 'Certificación Verificada',
          title: 'Introduction to Cybersecurity — Cisco Networking Academy',
          detail:
            'Certificación verificada en Credly. Ciberseguridad, vulnerabilidades de red, detección de amenazas y confidencialidad de datos.',
          credentialLabel: 'Credly ID',
          credentialValue: '5ccb9efd-e9a6-44f6-a29d-ac8512c6d67c',
          date: 'Oct. 2025'
        }
      ]
    },
    education: {
      title: 'Educación e Idiomas',
      subtitle: 'Formación universitaria en Tecnología de software y competencias lingüísticas.',
      academic: [
        {
          degree: 'Desarrollo de Software (Tecnología Superior en Desarrollo de Software)',
          institution: 'Universidad UTE',
          location: 'Quito, Ecuador',
          period: '2024 – Presente'
        },
        {
          degree: 'Bachiller en Ciencias',
          institution: 'Unidad Educativa «Carlos Zambrano O.»',
          location: 'Quito, Ecuador',
          period: '2024'
        }
      ],
      languages: [
        {
          language: 'Español',
          level: 'Nativo',
          detail: 'Lengua materna'
        },
        {
          language: 'Inglés',
          level: 'Nivel B1 (Intermedio)',
          detail: 'Certificado por EF Education First'
        }
      ]
    },
    contact: {
      title: 'Contacto Directo & Enlaces Verificados',
      subtitle:
        'Copia con un clic cualquiera de mis canales oficiales o accede directamente a mis repositorios y perfiles académicos.',
      ctaTitle: '¿Construimos software confiable juntos?',
      ctaSubtitle:
        'Abierto a roles de Desarrollo Full-Stack, Backend y Aseguramiento de Calidad (QA) en equipos locales e internacionales.',
      rights: 'Eduardo Yoshihiko Pérez Iwanaga · Quito, Ecuador'
    },
    terminal: {
      title: 'eduardo@quito-vps:~ — Terminal Interactiva',
      placeholder: 'Escribe un comando (ej. help, cv, pixelstore, yozenspa, github, linkedin)...',
      hint: 'Comandos: help, about, projects, qa, stack, credentials, contact, cv, pixelstore, yozenspa, github, linkedin, lang es, lang en, theme, clear',
      welcome:
        'Bienvenido a la consola interactiva de Eduardo Pérez Iwanaga. Escribe "help" para ver los comandos disponibles o haz clic en un atajo abajo.'
    }
  },
  en: {
    nav: {
      about: 'About',
      projects: 'Architecture & Projects',
      experience: 'QA & Experience',
      skills: 'Tech Matrix',
      credentials: 'Talks & Certs',
      education: 'Education',
      contact: 'Contact'
    },
    hero: {
      badge: 'Open to Full-Stack & QA Engineering Roles',
      name: 'Eduardo Yoshihiko Pérez Iwanaga',
      role: 'Full-Stack Software Developer | Backend & Quality Assurance (QA)',
      location: 'Quito, Ecuador',
      summary:
        'Software Development student at Universidad UTE focused on Full-Stack development and Quality Assurance (QA). Specialized in building scalable backend architectures with NestJS and Python (FastAPI/Django), modern frontend development with React and TypeScript, relational and document database management (PostgreSQL and MongoDB), test automation, and continuous deployment on Linux servers.',
      ctaProjects: 'Explore Architecture',
      ctaCv: 'Download CV (PDF)',
      ctaTerminal: 'Open Terminal (Ctrl+K)',
      ctaCopy: 'Copy Email',
      ctaCopied: 'Email Copied'
    },
    projects: {
      title: 'Interactive Production Projects Explorer',
      subtitle:
        'Click any architecture node to inspect data flow, engineering decisions, and Linux server deployment.',
      viewLive: 'Visit Live Site',
      clickNodeHint: 'Select a diagram node to inspect that architectural layer:',
      items: [
        {
          id: 'pixelstore',
          name: 'PixelStore — Full-Stack E-Commerce Platform',
          url: 'https://pixeltech.uaeftt-ute.site',
          domain: 'pixeltech.uaeftt-ute.site',
          screenshot: '/pixelstore.jpg',
          category: 'Full-Stack · Polyglot Persistence · AI',
          shortDesc:
            'Modular e-commerce architecture with polyglot persistence (PostgreSQL + MongoDB), OAuth 2.0 authentication, PayPal checkout, and an intelligent comparator powered by Google Gemini.',
          highlights: [
            'Built a modular architecture with polyglot persistence using TypeScript, NestJS, React, PostgreSQL, and MongoDB.',
            'Integrated OAuth 2.0 authentication, PayPal payment gateway, and an AI-powered product comparator using Google Gemini.',
            'Implemented CI/CD pipelines with GitHub Actions and automated deployment on a Linux VPS with PM2 and Nginx.'
          ],
          nodes: [
            {
              id: 'ps-frontend',
              label: 'Frontend SPA',
              tech: 'React + TypeScript',
              role: 'Presentation Layer',
              description:
                'Strictly typed modular e-commerce interface built with React and TypeScript for catalog browsing, checkout flow, and intelligent product comparison.',
              flow: 'Web Client ↔ RESTful API (HTTPS / JSON)'
            },
            {
              id: 'ps-backend',
              label: 'API & Security',
              tech: 'NestJS + OAuth 2.0 + PayPal',
              role: 'Core Business Logic',
              description:
                'Modular NestJS backend orchestrating OAuth 2.0 delegated authentication, commercial & logistics workflows, and PayPal payment processing.',
              flow: 'React Client → NestJS Controllers/Services → External Services & DBs'
            },
            {
              id: 'ps-data',
              label: 'Polyglot Persistence',
              tech: 'PostgreSQL + MongoDB',
              role: 'Hybrid Storage Layer',
              description:
                'Combines PostgreSQL for relational transactional integrity (users, orders, payments) with MongoDB for flexible product catalog attributes.',
              flow: 'NestJS Repositories ↔ PostgreSQL (Relational) + MongoDB (Document)'
            },
            {
              id: 'ps-ai',
              label: 'Smart Comparator',
              tech: 'Google Gemini API',
              role: 'Intelligent Processing',
              description:
                'AI-assisted comparison service powered by Google Gemini that evaluates product specifications to guide purchasing decisions.',
              flow: 'Product Selection → NestJS AI Service → Google Gemini → Structured Output'
            },
            {
              id: 'ps-devops',
              label: 'CI/CD & Linux VPS',
              tech: 'GitHub Actions + Nginx + PM2',
              role: 'Continuous Deployment',
              description:
                'Automated build and deployment pipelines via GitHub Actions targeting a Linux VPS managed with PM2 and Nginx reverse proxy.',
              flow: 'Git Push → GitHub Actions Pipeline → Linux VPS (PM2 + Nginx)'
            }
          ],
          tags: [
            'TypeScript',
            'NestJS',
            'React',
            'PostgreSQL',
            'MongoDB',
            'OAuth 2.0',
            'PayPal',
            'Google Gemini',
            'GitHub Actions',
            'PM2',
            'Nginx',
            'Linux (Ubuntu/Mint)'
          ]
        },
        {
          id: 'yozenspa',
          name: 'Yözen Spa — Commercial Web Platform & Operations',
          url: 'https://yozens.shop',
          domain: 'yozens.shop',
          screenshot: '/yozenspa.jpg',
          category: 'Corporate Web · Cloud & Automation',
          shortDesc:
            'Production corporate web platform hosted on Ubuntu VPS with Nginx, SSL, and Cloudflare, enhanced with local SEO strategy and virtual assistant customer support automation.',
          highlights: [
            'Developed and deployed a production corporate web platform on Ubuntu VPS with Nginx, SSL, and Cloudflare.',
            'Implemented a local SEO strategy and customer service automation via a virtual assistant.'
          ],
          nodes: [
            {
              id: 'yz-web',
              label: 'Commercial Platform',
              tech: 'HTML5 + CSS3 + Corporate Web',
              role: 'Digital Presence & Operations',
              description:
                'Production commercial platform tailored for service presentation, operational workflows, and local customer conversion.',
              flow: 'Visitor → Cloudflare Edge → Yözen Spa Web Platform'
            },
            {
              id: 'yz-assistant',
              label: 'Virtual Assistant',
              tech: 'Support Automation',
              role: 'Automated Customer Care',
              description:
                'Automated customer service assistant streamlining inquiries and operational appointment guidance.',
              flow: 'Customer Inquiry → Virtual Assistant → Automated Guidance'
            },
            {
              id: 'yz-seo',
              label: 'Local SEO',
              tech: 'Web Optimization & Indexing',
              role: 'Organic Visibility',
              description:
                'Technical local SEO strategy focused on geo-targeted search visibility and fast page load performance.',
              flow: 'Search Engines → Semantic Structure & Metadata → Organic Traffic'
            },
            {
              id: 'yz-infra',
              label: 'Cloud Infrastructure',
              tech: 'Ubuntu VPS + Nginx + SSL + Cloudflare',
              role: 'Security & Availability',
              description:
                'Ubuntu VPS production server configured with Nginx reverse proxy, SSL encryption, and Cloudflare DNS/CDN protection.',
              flow: 'Internet → Cloudflare (DNS/SSL) → Nginx Reverse Proxy → Ubuntu VPS'
            }
          ],
          tags: [
            'Linux (Ubuntu/Mint)',
            'Nginx',
            'SSL',
            'Cloudflare',
            'Local SEO',
            'Virtual Assistant',
            'HTML5',
            'CSS3'
          ]
        },
        {
          id: 'devarcade',
          name: 'Dev Arcade — Casual Minigames PWA & Android TWA Platform',
          url: 'https://dev-arcade-eight.vercel.app',
          domain: 'dev-arcade-eight.vercel.app',
          screenshot: '/devarcade.jpg',
          category: 'PWA · Android TWA · Canvas & Audio',
          shortDesc:
            'Interactive collection of 6 casual minigames (Wordle, Minesweeper, Neon Snake, Gem Crush, Cyber Dash, and Neon Blocks) inspired by the Wii Channel Menu, deployed as an offline PWA and packaged for Android.',
          highlights: [
            'Built 6 standalone game engines in React, TypeScript, and HTML5 Canvas with local high-score persistence.',
            'Configured Progressive Web App capabilities (Service Worker, manifest) and Digital Asset Links (assetlinks.json) for full-screen Android TWA.',
            'Engineered a hybrid audio system combining custom background tracks with procedural retro sound effects via Web Audio API.'
          ],
          nodes: [
            {
              id: 'da-hub',
              label: 'Channel Hub UI',
              tech: 'React + TypeScript + Vite',
              role: 'Navigation & Modular UI',
              description:
                'Console-inspired launcher supporting keyboard, touch, and mouse navigation with animated channel previews.',
              flow: 'User → HomeHub (Keyboard / Touch) → Dynamic Game Channel'
            },
            {
              id: 'da-engines',
              label: '2D Game Engines',
              tech: 'HTML5 Canvas + 2D Algorithms',
              role: 'Game Logic & Physics',
              description:
                'Custom implementations of platformer physics (Cyber Dash), matrix rotation (Neon Blocks), Match-3 cascades (Gem Crush), and grid collision.',
              flow: 'Game Loop (requestAnimationFrame) → Collision Engine → LocalStorage State'
            },
            {
              id: 'da-audio',
              label: 'Hybrid Audio Engine',
              tech: 'HTML5 Audio + Web Audio API',
              role: 'Sound Design',
              description:
                'Pairs per-channel background music tracks with zero-dependency synthesized retro sound effects.',
              flow: 'Gameplay Event → BgmPlayer (MP3) + Web Audio Synthesizer'
            },
            {
              id: 'da-pwa',
              label: 'PWA & Android TWA',
              tech: 'Service Worker + Digital Asset Links',
              role: 'Cross-Platform Delivery',
              description:
                'Installable on desktop and full-screen Android via SHA-256 Digital Asset Links verification hosted on Vercel.',
              flow: 'Vercel Edge → Service Worker (Offline) → Android TWA (.aab)'
            }
          ],
          tags: [
            'TypeScript',
            'React',
            'Vite',
            'HTML5',
            'CSS3',
            'PWA',
            'Web Audio API',
            'Android TWA'
          ]
        },
        {
          id: 'sentinel',
          name: 'Uptime Sentinel — HTTP Monitor & SSL Certificate Auditor',
          url: 'https://github.com/yochanperez/uptime-sentinel',
          domain: 'github.com/yochanperez/uptime-sentinel',
          screenshot: '',
          category: 'FastAPI · Observability · QA & CI',
          shortDesc:
            'Full-stack observability dashboard built with Python (FastAPI) and React + TypeScript to audit HTTP availability, network latency, and TLS/SSL certificate expiration in parallel.',
          highlights: [
            'Concurrent asynchronous endpoint auditing powered by asyncio.gather and httpx.AsyncClient.',
            'Direct TLS/SSL socket inspection extracting certificate issuer details and remaining days before expiration.',
            'Automated API contract test suite with Pytest and continuous integration workflow via GitHub Actions.'
          ],
          nodes: [
            {
              id: 'us-frontend',
              label: 'React Dashboard',
              tech: 'React + TypeScript + Vite',
              role: 'Real-Time Observability UI',
              description:
                'Responsive status dashboard with health indicators, latency bars, 60-second auto-refresh, and dynamic URL management.',
              flow: 'React Dashboard → GET /api/audit → Live Metrics View'
            },
            {
              id: 'us-api',
              label: 'Async REST API',
              tech: 'Python + FastAPI + Pydantic',
              role: 'Concurrency & Validation',
              description:
                'Typed REST endpoints with strict Pydantic URL validation and parallel execution of health audits.',
              flow: 'FastAPI Router → asyncio.gather() → Validated JSON Response'
            },
            {
              id: 'us-ssl',
              label: 'SSL & Network Probe',
              tech: 'Python ssl + socket + httpx',
              role: 'Infrastructure Auditing',
              description:
                'Direct TLS handshake on port 443 to compute remaining certificate validity alongside high-precision HTTP latency measurement.',
              flow: 'TLS Socket (443) + HTTP GET → SSL Days & Latency (ms)'
            },
            {
              id: 'us-ci',
              label: 'QA & CI/CD Pipeline',
              tech: 'Pytest + GitHub Actions + Nginx',
              role: 'Quality & Deployment',
              description:
                'Automated endpoint verification with Pytest/TestClient on every push and production hosting behind Nginx reverse proxy and PM2.',
              flow: 'Git Push → GitHub Actions (Pytest + Build) → Ubuntu VPS (PM2 + Nginx)'
            }
          ],
          tags: [
            'Python',
            'FastAPI',
            'TypeScript',
            'React',
            'Pytest',
            'GitHub Actions',
            'Nginx',
            'PM2',
            'Linux (Ubuntu/Mint)'
          ]
        },
        {
          id: 'contractauditor',
          name: 'API Contract Auditor — OpenAPI QA Automation CLI',
          url: 'https://github.com/yochanperez/api-contract-auditor',
          domain: 'github.com/yochanperez/api-contract-auditor',
          screenshot: '',
          category: 'Python · QA Automation · OpenAPI & CI',
          shortDesc:
            'Python command-line tool for QA Automation that discovers endpoints from OpenAPI specifications (/openapi.json), validates HTTP contracts, measures latency, and audits security headers.',
          highlights: [
            'Automatic discovery of deterministic GET routes from OpenAPI schemas with structured JSON report export.',
            'Defensive HTTP header auditing (Strict-Transport-Security, X-Content-Type-Options, X-Frame-Options).',
            'Network-isolated unit and integration tests using Pytest + httpx.MockTransport with CI/CD failure exit codes.'
          ],
          nodes: [
            {
              id: 'ca-parser',
              label: 'OpenAPI Parser',
              tech: 'Python + JSON Schema',
              role: 'Contract Discovery',
              description:
                'Parses the /openapi.json specification exposed by FastAPI or NestJS and filters deterministic GET paths.',
              flow: 'GET /openapi.json → Route Filter → Audit Queue'
            },
            {
              id: 'ca-core',
              label: 'HTTP & Security Engine',
              tech: 'httpx + Security Headers',
              role: 'Contract Validation',
              description:
                'Executes HTTP requests measuring millisecond latency, status codes, and defensive response headers.',
              flow: 'httpx Client → API Endpoints → HTTP & Header Validation'
            },
            {
              id: 'ca-cli',
              label: 'CLI & CI/CD Reports',
              tech: 'argparse + Exit Codes + JSON',
              role: 'Pipeline Integration',
              description:
                'Exports structured reports (--json-out) and returns exit code 1 on contract regressions to gate deployments.',
              flow: 'AuditReport → Console / JSON → Exit Code (0 / 1)'
            },
            {
              id: 'ca-qa',
              label: 'Mocked Pytest Suite',
              tech: 'Pytest + httpx.MockTransport + GitHub Actions',
              role: 'Automated Quality',
              description:
                'Deterministic test suite without external network dependencies running automatically on every push.',
              flow: 'Git Push → GitHub Actions → Pytest (MockTransport)'
            }
          ],
          tags: [
            'Python',
            'RESTful APIs',
            'Unit & Functional Testing',
            'GitHub Actions',
            'Linux (Ubuntu/Mint)'
          ]
        },
        {
          id: 'portauditor',
          name: 'Port Security Auditor — Concurrent Scanner & Fingerprinting',
          url: 'https://github.com/yochanperez/port-security-auditor',
          domain: 'github.com/yochanperez/port-security-auditor',
          screenshot: '',
          category: 'Python · Cybersecurity · Linux Hardening',
          shortDesc:
            'Zero-dependency Python CLI tool (socket + ThreadPoolExecutor) for defensive attack-surface auditing on Linux servers, service banner grabbing, and risk classification.',
          highlights: [
            'High-speed concurrent TCP port scanning powered by Python standard library ThreadPoolExecutor.',
            'Service banner grabbing across SSH, HTTP, and database ports to identify outdated or unintentionally exposed services.',
            'Severity-based risk classification (INFO to CRITICAL) with hardening advice and real loopback socket tests in Pytest.'
          ],
          nodes: [
            {
              id: 'pa-scanner',
              label: 'Concurrent TCP Engine',
              tech: 'Python socket + ThreadPoolExecutor',
              role: 'Port Probing',
              description:
                'Scans critical ports or custom ranges in parallel using worker threads with strict socket timeouts.',
              flow: 'Target Host → TCP Thread Pool → Open Port Detection'
            },
            {
              id: 'pa-banner',
              label: 'Banner Grabbing',
              tech: 'TCP Payloads + Fingerprinting',
              role: 'Service Identification',
              description:
                'Inspects initial service responses (OpenSSH, web servers, SQL/NoSQL engines) to detect exposed versions.',
              flow: 'Open Socket → Banner Read → Version Analysis'
            },
            {
              id: 'pa-risk',
              label: 'Risk & Hardening Engine',
              tech: 'Severity Rules + JSON Report',
              role: 'Defensive Remediation',
              description:
                'Assigns severity levels (CRITICAL, HIGH, MEDIUM, LOW) with actionable firewall, local binding, and TLS recommendations.',
              flow: 'Finding → Severity Classification → Hardening Guidance'
            },
            {
              id: 'pa-qa',
              label: 'Real Socket Testing',
              tech: 'Pytest + Loopback Sockets + GitHub Actions',
              role: 'CI Verification',
              description:
                'Spins up ephemeral TCP listeners on 127.0.0.1 during Pytest runs to verify accurate open-port detection.',
              flow: 'Pytest → Local Ephemeral Socket → Scan Verification'
            }
          ],
          tags: [
            'Python',
            'Linux (Ubuntu/Mint)',
            'Unit & Functional Testing',
            'GitHub Actions'
          ]
        },
        {
          id: 'jarvis',
          name: 'Dev J.A.R.V.I.S. — AI Agent Orchestrator with Function Calling',
          url: 'https://github.com/yochanperez/dev-jarvis-agent',
          domain: 'github.com/yochanperez/dev-jarvis-agent',
          screenshot: '',
          category: 'Google Gemini API · FastAPI · AI Agents',
          shortDesc:
            'Autonomous task orchestrator inspired by HuggingGPT/JARVIS architectures built with Python (FastAPI), Google GenAI SDK (Function Calling), and React + TypeScript to run technical diagnostics with full execution traces.',
          highlights: [
            'Multi-turn Function Calling loop with Google Gemini to select and chain HTTP/SSL, TCP port, and GitHub API tools.',
            'Transparent execution trace panel in React + TypeScript displaying invoked arguments and raw JSON tool outputs.',
            'Offline local fallback mode and automated integration test suite powered by Pytest and GitHub Actions.'
          ],
          nodes: [
            {
              id: 'jv-ui',
              label: 'React HUD Console',
              tech: 'React 19 + TypeScript + Vite',
              role: 'UI & Trace Observability',
              description:
                'Interactive console with quick-action prompts, model synthesis, and step-by-step tool invocation cards.',
              flow: 'User Prompt → POST /api/chat → Reply + Trace Panel'
            },
            {
              id: 'jv-brain',
              label: 'Gemini Orchestrator',
              tech: 'Python + Google GenAI SDK',
              role: 'Planning & Function Calling',
              description:
                'Manages the multi-turn reasoning loop between the LLM and the Python tool registry until diagnostics complete.',
              flow: 'Gemini Model → FunctionCall → FunctionResponse → Final Synthesis'
            },
            {
              id: 'jv-tools',
              label: 'Technical Toolbox',
              tech: 'httpx + socket + ssl + GitHub API',
              role: 'Tool Execution',
              description:
                'Typed tools for SSL/HTTP health auditing, GitHub repository inspection, TCP port probing, and host diagnostics.',
              flow: 'Tool Registry → Deterministic Execution → JSON Payload'
            },
            {
              id: 'jv-qa',
              label: 'Contracts & CI',
              tech: 'Pydantic + Pytest + GitHub Actions',
              role: 'Quality & Validation',
              description:
                'Strict Pydantic schema contracts and automated orchestrator integration tests running on every push.',
              flow: 'Git Push → GitHub Actions → Pytest + TypeScript Build'
            }
          ],
          tags: [
            'Python',
            'FastAPI',
            'TypeScript',
            'React',
            'Unit & Functional Testing',
            'GitHub Actions'
          ]
        },
      ]
    },
    experience: {
      title: 'Professional Experience & Interactive QA Runner',
      subtitle:
        'During my internship at OpenLAB (Sep. 2025 – Feb. 2026), I ensured software reliability through Odoo unit testing and Cypress E2E functional test automation.',
      simulatorTitle: 'Interactive QA Test Suite Runner (OpenLAB / EPMSA)',
      simulatorSubtitle:
        'Run an interactive simulation of the unit and functional E2E validation workflows applied in my QA role.',
      runSuite: 'Run Test Suite',
      runningSuite: 'Running tests...',
      resetSuite: 'Reset',
      suiteReady: 'Ready to execute 4 verification scenarios (Odoo Unit + Cypress E2E).',
      suitePassed: 'Suite completed: 4/4 checks passed with zero regressions.',
      testCases: [
        {
          id: 'UNIT-01',
          runner: 'Odoo Unit Test',
          name: 'Business logic integrity & model rules validation in Odoo module',
          detail: 'Isolated verification of model methods, field constraints, and state transitions.'
        },
        {
          id: 'UNIT-02',
          runner: 'Odoo Unit Test',
          name: 'Exception handling & transactional record consistency check',
          detail: 'Verification of invalid input handling and clean rollback on validation errors.'
        },
        {
          id: 'E2E-01',
          runner: 'Cypress E2E',
          name: 'End-to-end authentication and user navigation functional flow',
          detail: 'Real-browser automation verifying rendering, view permissions, and response behavior.'
        },
        {
          id: 'E2E-02',
          runner: 'Cypress E2E',
          name: 'Early regression detection across critical system forms',
          detail: 'DOM assertions, XHR/Fetch interception, and end-to-end confirmation checks.'
        }
      ],
      items: [
        {
          role: 'Quality Assurance (QA) & Development Intern',
          company: 'OpenLAB',
          projectContext: 'EPMSA Project',
          period: 'Sep. 2025 – Feb. 2026',
          location: 'Quito, Ecuador',
          bullets: [
            'Designed and executed unit tests in Odoo environments, ensuring business logic integrity.',
            'Automated functional end-to-end tests using Cypress, optimizing early defect detection.',
            'Provided technical support in software development, debugging, and maintenance.'
          ],
          tags: [
            'Cypress',
            'Unit & Functional Testing',
            'Odoo',
            'Python',
            'Git / GitLab'
          ]
        }
      ]
    },
    skills: {
      title: 'Interactive Technical Stack Matrix',
      subtitle:
        'Filter by domain or click any technology to highlight where I have applied it (production projects or QA experience).',
      clearSelection: 'Clear selection',
      selectedTechPrefix: 'Applied in:',
      generalStackLabel: 'Verified in technical CV stack',
      tabs: [
        { id: 'all', label: 'All Stack' },
        { id: 'backend', label: 'Backend & APIs' },
        { id: 'frontend', label: 'Frontend' },
        { id: 'databases', label: 'Databases' },
        { id: 'devops', label: 'QA, DevOps & Cloud' }
      ],
      categories: [
        {
          id: 'backend',
          title: 'Backend & APIs',
          description: 'Modular service design, secure authentication, and REST API engineering.',
          items: ['TypeScript', 'NestJS', 'Python', 'FastAPI', 'Django', 'RESTful APIs', 'OAuth 2.0']
        },
        {
          id: 'frontend',
          title: 'Frontend',
          description: 'Modern, responsive, and high-performance web interfaces.',
          items: ['React', 'HTML5', 'CSS3', 'Vite']
        },
        {
          id: 'databases',
          title: 'Databases',
          description: 'Relational and document modeling, querying, and optimization.',
          items: ['PostgreSQL', 'MongoDB']
        },
        {
          id: 'devops',
          title: 'QA, DevOps & Cloud',
          description: 'Test automation, containers, Linux servers, and CI/CD pipelines.',
          items: [
            'Cypress',
            'Unit & Functional Testing',
            'Linux (Ubuntu/Mint)',
            'Nginx',
            'PM2',
            'Docker',
            'GitHub Actions',
            'Git / GitLab'
          ]
        }
      ]
    },
    credentials: {
      title: 'Scientific Talks & Certifications',
      subtitle: 'Academic speaking engagements and verified industry credentials with one-click ID copy.',
      copyId: 'Copy ID',
      copiedId: 'ID Copied',
      items: [
        {
          type: 'International Oral Presentation',
          title: 'Speaker — III International Symposium on Open Science 2026',
          detail:
            'Oral presentation: "PixelStore: A Modular E-Commerce Architecture with Intelligent Processing for Integrated Commercial and Logistics Management".',
          credentialLabel: 'Credential',
          credentialValue: 'CERT-2026-0403',
          date: 'Nov. 2026'
        },
        {
          type: 'Verified Certification',
          title: 'Introduction to Cybersecurity — Cisco Networking Academy',
          detail:
            'Verified certification on Credly. Cybersecurity fundamentals, network vulnerabilities, threat detection, and data confidentiality.',
          credentialLabel: 'Credly ID',
          credentialValue: '5ccb9efd-e9a6-44f6-a29d-ac8512c6d67c',
          date: 'Oct. 2025'
        }
      ]
    },
    education: {
      title: 'Education & Languages',
      subtitle: 'Academic background in software engineering and language proficiency.',
      academic: [
        {
          degree: 'Software Development (Information Technology Engineering)',
          institution: 'Universidad UTE',
          location: 'Quito, Ecuador',
          period: '2024 – Present'
        },
        {
          degree: 'High School Diploma in Sciences (Bachiller en Ciencias)',
          institution: 'Unidad Educativa "Carlos Zambrano O."',
          location: 'Quito, Ecuador',
          period: '2024'
        }
      ],
      languages: [
        {
          language: 'Spanish',
          level: 'Native',
          detail: 'Mother tongue'
        },
        {
          language: 'English',
          level: 'B1 Level (Intermediate)',
          detail: 'Certified by EF Education First'
        }
      ]
    },
    contact: {
      title: 'Direct Contact & Verified Links',
      subtitle:
        'One-click copy for any official contact channel or direct access to repositories and academic profiles.',
      ctaTitle: 'Let’s build reliable software together.',
      ctaSubtitle:
        'Open to Full-Stack Development, Backend Engineering, and Quality Assurance (QA) opportunities.',
      rights: 'Eduardo Yoshihiko Pérez Iwanaga · Quito, Ecuador'
    },
    terminal: {
      title: 'eduardo@quito-vps:~ — Interactive Terminal',
      placeholder: 'Type a command (e.g., help, cv, pixelstore, yozenspa, github, linkedin)...',
      hint: 'Commands: help, about, projects, qa, stack, credentials, contact, cv, pixelstore, yozenspa, github, linkedin, lang es, lang en, theme, clear',
      welcome:
        'Welcome to Eduardo Pérez Iwanaga’s interactive console. Type "help" to list commands or click a quick shortcut below.'
    }
  }
};


export const TECH_USAGE_MAP: Record<string, string[]> = {
  TypeScript: ['PixelStore (pixeltech.uaeftt-ute.site)', 'Dev Arcade (dev-arcade-eight.vercel.app)'],
  NestJS: ['PixelStore (pixeltech.uaeftt-ute.site)'],
  React: ['PixelStore (pixeltech.uaeftt-ute.site)', 'Dev Arcade (dev-arcade-eight.vercel.app)'],
  PostgreSQL: ['PixelStore (pixeltech.uaeftt-ute.site)'],
  MongoDB: ['PixelStore (pixeltech.uaeftt-ute.site)'],
  'OAuth 2.0': ['PixelStore (pixeltech.uaeftt-ute.site)'],
  'APIs RESTful': ['PixelStore (pixeltech.uaeftt-ute.site)'],
  'RESTful APIs': ['PixelStore (pixeltech.uaeftt-ute.site)'],
  HTML5: ['PixelStore', 'Yözen Spa', 'Dev Arcade (Canvas)'],
  CSS3: ['PixelStore', 'Yözen Spa', 'Dev Arcade'],
  Vite: ['Dev Arcade (dev-arcade-eight.vercel.app)', 'Frontend Tooling'],
  Python: ['Linux J.A.R.V.I.S. Copilot', 'Dev J.A.R.V.I.S. Agent', 'Uptime Sentinel', 'API Contract Auditor', 'Port Security Auditor'],
  FastAPI: ['Dev J.A.R.V.I.S. Agent', 'Uptime Sentinel'],
  Django: ['Backend APIs (CV Stack)'],
  Cypress: ['OpenLAB — Proyecto EPMSA (QA Automation)'],
  'Pruebas Unitarias y Funcionales': ['OpenLAB — Proyecto EPMSA (Odoo Unit & Cypress E2E)'],
  'Unit & Functional Testing': ['OpenLAB — Proyecto EPMSA (Odoo Unit & Cypress E2E)'],
  'Linux (Ubuntu/Mint)': ['Linux J.A.R.V.I.S. Copilot', 'PixelStore VPS', 'Yözen Spa Ubuntu VPS'],
  Nginx: ['PixelStore VPS', 'Yözen Spa Ubuntu VPS'],
  PM2: ['PixelStore Linux VPS'],
  Docker: ['DevOps & Containers (CV Stack)'],
  'GitHub Actions': ['PixelStore CI/CD', 'Uptime Sentinel CI', 'API Contract Auditor CI', 'Port Security Auditor CI'],
  'Git / GitLab': ['PixelStore', 'OpenLAB QA & Desarrollo']
};

