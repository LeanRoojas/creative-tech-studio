import type { Locale } from '../config/site';
export type EditorialItem = { title: string; description: string };
type Five<T> = readonly [T, T, T, T, T];
type Four<T> = readonly [T, T, T, T];
export type SectionIntro = { label: string; title: string; description?: string };
export type Service = EditorialItem & {
  icon: 'business' | 'digital' | 'software' | 'creative';
  capabilities: readonly string[];
  note?: string;
};
export type EmpowermentContent = SectionIntro & { principles: Four<string> };
type BusinessContent = {
  challenges: SectionIntro & { photoAlt: string; items: Five<EditorialItem> };
  services: SectionIntro & { capabilitiesLabel: string; items: Four<Service> };
  approach: SectionIntro & { steps: Five<EditorialItem>; empowerment: EmpowermentContent };
};
export const businessContent = {
  es: {
    challenges: {
      label: 'DESAFÍOS REALES', title: 'Todo negocio tiene desafíos. Y oportunidades.',
      description: 'La tecnología puede ayudarte a avanzar, siempre que esté al servicio de lo que realmente necesitás.',
      photoAlt: 'Una mujer prepara cajas de pedidos en un pequeño comercio de ropa iluminado por luz natural.',
      items: [
        { title: 'Quiero llegar a más clientes.', description: 'Mejorar mi presencia digital y encontrar nuevas oportunidades comerciales.' },
        { title: 'Pierdo demasiado tiempo en tareas repetitivas.', description: 'Simplificar procesos y automatizar el trabajo operativo.' },
        { title: 'Mis herramientas no trabajan juntas.', description: 'Conectar sistemas, organizar información y reducir la complejidad.' },
        { title: 'Tengo una idea, pero no sé cómo llevarla adelante.', description: 'Transformar una necesidad o una idea en una solución digital concreta.' },
        { title: 'Quiero aprovechar mejor la tecnología.', description: 'Incorporar herramientas digitales e inteligencia artificial con un propósito claro.' },
      ],
    },
    services: {
      label: 'SERVICIOS', title: 'Distintos desafíos. Soluciones a medida.',
      description: 'Combino tecnología, estrategia y creatividad para construir soluciones adaptadas a cada necesidad.',
      capabilitiesLabel: 'Capacidades',
      items: [
        { icon: 'business', title: 'Transformación de negocios', description: 'Simplificar la forma en que trabajás y aprovechar mejor tus recursos.', capabilities: ['Procesos', 'CRM', 'Automatización', 'Inteligencia artificial', 'Adopción digital'] },
        { icon: 'digital', title: 'Presencia digital y comercio', description: 'Construir una presencia digital que conecte tu negocio con más personas.', capabilities: ['Sitios web', 'E-commerce', 'Landing pages', 'Alojamiento web'] },
        { icon: 'software', title: 'Software y tecnología', description: 'Desarrollar, conectar y evolucionar herramientas que resuelvan necesidades concretas.', capabilities: ['Salesforce', 'Frontend', 'APIs e integraciones', 'Arquitectura', 'Mantenimiento'] },
        { icon: 'creative', title: 'Soluciones creativas y visuales', description: 'Explorar cómo el diseño y la comunicación visual pueden fortalecer una experiencia digital.', capabilities: ['Interfaces', 'Diseño', 'Fotografía', 'Recursos visuales'], note: 'Capacidades creativas en desarrollo.' },
      ],
    },
    approach: {
      label: 'METODOLOGÍA', title: 'Las buenas soluciones empiezan escuchando.',
      steps: [
        { title: 'Comprender', description: 'Conocer tu contexto, tus necesidades y aquello que querés lograr.' },
        { title: 'Diseñar', description: 'Definir una solución clara, viable y adaptada a tus recursos.' },
        { title: 'Construir', description: 'Transformar las ideas en herramientas funcionales, cuidadas y accesibles.' },
        { title: 'Validar', description: 'Comprobar que la solución funciona y responde a las necesidades reales.' },
        { title: 'Evolucionar', description: 'Acompañar su adopción, aprender y mejorar cuando sea necesario.' },
      ],
      empowerment: {
        label: 'ACOMPAÑAMIENTO DIGITAL', title: 'La tecnología debería darte autonomía, no dependencia.',
        description: 'Mi trabajo no termina cuando una herramienta comienza a funcionar. También busco que puedas comprenderla, utilizarla y aprovechar su potencial con confianza.',
        principles: ['Herramientas comprensibles.', 'Transferencia de conocimiento.', 'Documentación clara.', 'Adopción responsable de tecnología e IA.'],
      },
    },
  },
  en: {
    challenges: {
      label: 'REAL CHALLENGES', title: 'Every business has challenges. And opportunities.',
      description: 'Technology can help you move forward when it serves what you truly need.',
      photoAlt: 'A woman prepares order boxes in a small clothing shop lit by natural light.',
      items: [
        { title: 'I want to reach more customers.', description: 'Improve my digital presence and discover new business opportunities.' },
        { title: 'I spend too much time on repetitive tasks.', description: 'Simplify processes and automate routine work.' },
        { title: "My tools don't work together.", description: 'Connect systems, organize information and reduce complexity.' },
        { title: "I have an idea, but I don't know how to make it happen.", description: 'Turn a need or an idea into a practical digital solution.' },
        { title: 'I want to make better use of technology.', description: 'Adopt digital tools and artificial intelligence with a clear purpose.' },
      ],
    },
    services: {
      label: 'SERVICES', title: 'Different challenges. Tailored solutions.',
      description: 'I combine technology, strategy and creativity to build solutions tailored to each need.',
      capabilitiesLabel: 'Capabilities',
      items: [
        { icon: 'business', title: 'Business Transformation', description: 'Simplify the way you work and make better use of your resources.', capabilities: ['Business processes', 'CRM', 'Automation', 'Artificial intelligence', 'Digital adoption'] },
        { icon: 'digital', title: 'Digital Presence & Commerce', description: 'Build a digital presence that connects your business with more people.', capabilities: ['Websites', 'E-commerce', 'Landing pages', 'Web hosting'] },
        { icon: 'software', title: 'Software & Technology', description: 'Build, connect and evolve tools that address specific needs.', capabilities: ['Salesforce', 'Frontend development', 'APIs and integrations', 'Architecture', 'Maintenance'] },
        { icon: 'creative', title: 'Creative & Visual Solutions', description: 'Explore how design and visual communication can enhance digital experiences.', capabilities: ['Interfaces', 'Design', 'Photography', 'Visual assets'], note: 'Creative capabilities in development.' },
      ],
    },
    approach: {
      label: 'OUR APPROACH', title: 'Good solutions begin with listening.',
      steps: [
        { title: 'Understand', description: 'Get to know your context, your needs and what you want to achieve.' },
        { title: 'Design', description: 'Define a clear, practical solution tailored to your resources.' },
        { title: 'Build', description: 'Turn ideas into functional, thoughtfully crafted and accessible tools.' },
        { title: 'Validate', description: 'Verify that the solution works and addresses real needs.' },
        { title: 'Evolve', description: 'Support its adoption, learn and improve whenever necessary.' },
      ],
      empowerment: {
        label: 'DIGITAL EMPOWERMENT', title: 'Technology should empower you, not create dependency.',
        description: "My work doesn't end when a tool starts working. I also want you to understand it, use it and make the most of its potential with confidence.",
        principles: ['Tools that are easy to understand.', 'Knowledge transfer.', 'Clear documentation.', 'Responsible adoption of technology and AI.'],
      },
    },
  },
} satisfies Record<Locale, BusinessContent>;
