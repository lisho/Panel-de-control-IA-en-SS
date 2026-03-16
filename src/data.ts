import { CourseBlock, AIModel, AITool } from './types';

export const courseBlocks: CourseBlock[] = [
  {
    id: 'block-1',
    title: 'Introducción a la Inteligencia Artificial',
    description: 'Conceptos básicos, historia y evolución de la IA. ¿Qué es y qué no es IA?',
    contents: [
      'Conceptos básicos de IA',
      'Tipos de IA (Estrecha vs General)',
      'Breve historia de la IA',
      'Mitos y realidades'
    ]
  },
  {
    id: 'block-2',
    title: 'IA Generativa y Modelos de Lenguaje',
    description: 'Cómo funcionan los LLMs y cómo interactuar con ellos eficazmente.',
    contents: [
      '¿Qué es la IA Generativa?',
      'Introducción a los Grandes Modelos de Lenguaje (LLMs)',
      'Ingeniería de Prompts (Prompt Engineering) básica',
      'Técnicas avanzadas de prompting'
    ]
  },
  {
    id: 'block-3',
    title: 'Aplicaciones en Servicios Sociales',
    description: 'Casos de uso reales y potenciales de la IA en el ámbito de los servicios sociales locales.',
    contents: [
      'Automatización de tareas administrativas y burocráticas',
      'Análisis de datos sociales y detección de vulnerabilidades',
      'Asistentes virtuales para atención al ciudadano',
      'Apoyo en la redacción de informes sociales'
    ]
  },
  {
    id: 'block-4',
    title: 'Ética, Privacidad y Marco Legal',
    description: 'Consideraciones éticas y legales al usar IA con datos sensibles de ciudadanos.',
    contents: [
      'Sesgos algorítmicos en la IA',
      'Protección de datos (RGPD) y confidencialidad',
      'Transparencia y explicabilidad de las decisiones',
      'Reglamento Europeo de IA (AI Act)'
    ]
  }
];

export const aiModels: AIModel[] = [
  { 
    name: 'Gemini 1.5 Pro', 
    type: 'Multimodal (Texto, Imagen, Audio, Video)', 
    provider: 'Google', 
    useCase: 'Análisis de informes complejos, redacción de documentos largos, procesamiento de múltiples formatos de archivo simultáneamente.',
    logoUrl: 'https://www.gstatic.com/lamda/images/gemini_sparkle_v002_d473530c25c7a46616450.svg'
  },
  { 
    name: 'GPT-4o', 
    type: 'Multimodal (Texto, Imagen, Audio)', 
    provider: 'OpenAI', 
    useCase: 'Asistentes conversacionales rápidos, generación de texto de alta calidad, análisis de datos estructurados.',
    logoUrl: 'https://openai.com/favicon.ico'
  },
  { 
    name: 'Claude 3.5 Sonnet', 
    type: 'LLM (Texto, Visión)', 
    provider: 'Anthropic', 
    useCase: 'Redacción con tono natural y empático, análisis de documentos muy extensos, tareas que requieren seguir instrucciones precisas.',
    logoUrl: 'https://www.anthropic.com/favicon.ico'
  },
  { 
    name: 'Llama 3', 
    type: 'LLM (Texto)', 
    provider: 'Meta', 
    useCase: 'Modelos de código abierto que pueden desplegarse localmente para garantizar la máxima privacidad de los datos de los usuarios.',
    logoUrl: 'https://meta.ai/favicon.ico'
  },
  { 
    name: 'Whisper', 
    type: 'Speech-to-Text', 
    provider: 'OpenAI', 
    useCase: 'Transcripción automática de entrevistas, reuniones o notas de voz con alta precisión.',
    logoUrl: 'https://openai.com/favicon.ico'
  }
];

export const aiTools: AITool[] = [
  { 
    name: 'ChatGPT', 
    category: 'Chatbot / Asistente', 
    description: 'Interfaz conversacional accesible para interactuar con los modelos GPT. Útil para consultas rápidas y redacción de borradores.', 
    socialServicesUse: 'Redacción de correos electrónicos, resúmenes de normativas, creación de guías para ciudadanos y apoyo en la redacción de informes sociales.',
    supportedModels: 'GPT-3.5, GPT-4, GPT-4o',
    link: 'https://chatgpt.com',
    logoUrl: 'https://chatgpt.com/favicon.ico'
  },
  { 
    name: 'Google AI Studio', 
    category: 'Desarrollo / Prototipado', 
    description: 'Entorno profesional para experimentar con los modelos Gemini, ajustar parámetros y crear prompts complejos.', 
    socialServicesUse: 'Creación de asistentes personalizados para responder preguntas frecuentes sobre ayudas sociales usando documentos locales.',
    supportedModels: 'Gemini 1.5 Pro, Gemini 1.5 Flash',
    link: 'https://aistudio.google.com',
    logoUrl: 'https://aistudio.google.com/favicon.ico'
  },
  { 
    name: 'Microsoft Copilot', 
    category: 'Productividad', 
    description: 'Asistente integrado en el ecosistema Microsoft 365 (Word, Excel, Teams) para mejorar la productividad diaria.', 
    socialServicesUse: 'Análisis rápido de hojas de cálculo con datos demográficos, creación de presentaciones para intervenciones comunitarias.',
    supportedModels: 'GPT-4, GPT-4 Turbo',
    link: 'https://copilot.microsoft.com',
    logoUrl: 'https://copilot.microsoft.com/favicon.ico'
  },
  { 
    name: 'Perplexity AI', 
    category: 'Buscador con IA', 
    description: 'Motor de búsqueda que utiliza IA para dar respuestas directas citando las fuentes de información. Ideal para investigación.', 
    socialServicesUse: 'Búsqueda rápida y fiable de legislación actualizada, recursos comunitarios y normativas de ayudas.',
    supportedModels: 'Modelos propios, GPT-4o, Claude 3 (en versión Pro)',
    link: 'https://www.perplexity.ai',
    logoUrl: 'https://www.perplexity.ai/favicon.ico'
  },
  { 
    name: 'NotebookLM', 
    category: 'Análisis de Documentos', 
    description: 'Herramienta de Google que permite subir tus propios documentos y usar la IA para analizarlos, resumirlos y hacerles preguntas.', 
    socialServicesUse: 'Análisis profundo de expedientes largos, extracción de datos clave de historiales sociales sin riesgo de alucinaciones externas.',
    supportedModels: 'Gemini 1.5 Pro',
    link: 'https://notebooklm.google.com',
    logoUrl: 'https://notebooklm.google.com/favicon.ico'
  }
];
