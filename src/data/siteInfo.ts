import type { Props as SeoProps } from '../components/Seo.astro';
import type { Locale } from './i18n';
import {
  AUTHOR_NAME,
  AUTHOR_PERSON_SCHEMA,
  AUTHOR_URL,
  DEFAULT_OG_IMAGE,
  ORGANIZATION_SCHEMA,
  SITE_NAME,
  SITE_URL,
} from './site';

export type InfoPageKind = 'privacy' | 'terms' | 'contact';

export interface InfoSection {
  id: string;
  heading: string;
  paragraphs: string[];
  bullets?: Array<{ label?: string; text: string }>;
}

export interface InfoAction {
  label: string;
  href: string;
  external?: boolean;
  variant: 'primary' | 'tonal';
}

export interface InfoContactChannel {
  title: string;
  description: string;
  actionLabel: string;
  href: string;
  external?: boolean;
}

export interface InfoPageCopy {
  title: string;
  description: string;
  keywords: string;
  ogTitle: string;
  breadcrumbHome: string;
  breadcrumbCurrent: string;
  eyebrow: string;
  h1: string;
  lead: string;
  updatedLabel: string;
  updatedDate: string;
  highlights: Array<{ value: string; label: string }>;
  sections: InfoSection[];
  channels?: InfoContactChannel[];
  actions: InfoAction[];
  relatedHeading: string;
  relatedLinks: Array<{ label: string; slug: 'about' | InfoPageKind }>;
}

const SLUG_MAP: Record<InfoPageKind, string> = {
  privacy: 'privacy',
  terms: 'terms',
  contact: 'contact',
};

const OG_LOCALE: Record<Locale, string> = {
  en: 'en_US',
  es: 'es_ES',
  fr: 'fr_FR',
};

export function infoPath(lang: Locale, kind: InfoPageKind): string {
  const slug = SLUG_MAP[kind];
  return lang === 'en' ? `/${slug}/` : `/${lang}/${slug}/`;
}

export function infoAltLinks(kind: InfoPageKind): Record<Locale, string> {
  return {
    en: `${SITE_URL}${infoPath('en', kind)}`,
    es: `${SITE_URL}${infoPath('es', kind)}`,
    fr: `${SITE_URL}${infoPath('fr', kind)}`,
  };
}

const COPY: Record<InfoPageKind, Record<Locale, InfoPageCopy>> = {
  privacy: {
    en: {
      title: 'Privacy Policy | Online Tools — Client-Side Web Utilities',
      description:
        'Read how Online Tools handles privacy: 100% client-side tool processing, local browser storage, Google Analytics, AdSense cookies, and your choices.',
      keywords:
        'privacy policy, online tools privacy, client-side tools, cookies, Google Analytics, Google AdSense, localStorage',
      ogTitle: 'Privacy Policy — Online Tools',
      breadcrumbHome: 'Home',
      breadcrumbCurrent: 'Privacy Policy',
      eyebrow: 'Privacy-First by Design',
      h1: 'Privacy Policy',
      lead: 'Online Tools processes your files, tokens, code snippets, and calculations directly inside your browser. We never upload your tool inputs to our servers.',
      updatedLabel: 'Last updated',
      updatedDate: 'November 2026',
      highlights: [
        { value: '0', label: 'File Uploads to Server' },
        { value: '100%', label: 'In-Browser Processing' },
        { value: '0', label: 'Accounts Required' },
      ],
      sections: [
        {
          id: 'client-side-processing',
          heading: '1. Zero-Upload Client-Side Tool Processing',
          paragraphs: [
            'All utilities on Online Tools — including JSON formatters, JWT debuggers, Basic Auth generators, text diff tools, image resizers, PDF mergers/splitters, HEIC viewers, screen recorders, and calculators — execute locally inside your web browser using standard Web APIs (Canvas, Web Audio, MediaRecorder, WebAssembly, and JavaScript).',
            'Any data you paste, type, record, or select from disk stays in your browser tab’s volatile memory and is discarded when you clear it or close the tab.',
          ],
        },
        {
          id: 'local-storage',
          heading: '2. Browser Storage & Offline Caching',
          paragraphs: [
            'Some preferences and convenience states are saved strictly on your own device using standard browser storage (no server synchronization):',
          ],
          bullets: [
            {
              label: 'Theme Preference:',
              text: 'Light/dark mode selection is stored in localStorage so pages match your choice across visits.',
            },
            {
              label: 'Calculator State:',
              text: 'Tools such as the Grade Calculator or JEE Mock Test store progress locally in your browser so accidental refreshes do not lose your work.',
            },
            {
              label: 'Service Worker Cache:',
              text: 'Static application assets and localized tool pages may be cached offline in your browser Cache Storage for faster loading.',
            },
          ],
        },
        {
          id: 'analytics-and-ads',
          heading: '3. Analytics, Advertising & Third-Party Services',
          paragraphs: [
            'While your tool inputs never leave your browser, this static website uses third-party scripts to understand aggregate traffic and help fund free hosting:',
          ],
          bullets: [
            {
              label: 'Google Analytics (GA4):',
              text: 'Measures aggregated page visits, device viewport categories, and tool popularity without reading content typed inside tool inputs.',
            },
            {
              label: 'Google AdSense:',
              text: 'May display advertisements on eligible pages and use cookies or similar identifiers to serve, limit, and measure ads based on prior visits.',
            },
            {
              label: 'Static Asset Delivery:',
              text: 'Fonts (such as Google Fonts) and pages served over GitHub Pages / Cloudflare may involve standard HTTP connection logs handled by the infrastructure provider.',
            },
          ],
        },
        {
          id: 'your-choices',
          heading: '4. Your Privacy Controls & Contact',
          paragraphs: [
            'You can clear localStorage and Service Worker caches anytime through your browser settings, disable or restrict third-party cookies, use your browser’s built-in tracking protection, or manage Google ad personalization in your Google Ad Settings.',
            'If you have any questions about how Online Tools handles privacy, please reach out via our Contact page.',
          ],
        },
      ],
      actions: [
        { label: 'Explore All Tools', href: '/tools/', variant: 'primary' },
        { label: 'Contact & Questions', href: '/contact/', variant: 'tonal' },
      ],
      relatedHeading: 'Related Pages',
      relatedLinks: [
        { label: 'Terms of Service', slug: 'terms' },
        { label: 'Contact & Feedback', slug: 'contact' },
        { label: 'About Online Tools', slug: 'about' },
      ],
    },
    es: {
      title: 'Política de Privacidad | Online Tools — Utilidades Web',
      description:
        'Conoce cómo protege tu privacidad Online Tools: procesamiento 100 % local en el navegador, almacenamiento local, Google Analytics, AdSense y tus opciones.',
      keywords:
        'política de privacidad, privacidad online tools, herramientas locales, cookies, Google Analytics, Google AdSense, localStorage',
      ogTitle: 'Política de Privacidad — Online Tools',
      breadcrumbHome: 'Inicio',
      breadcrumbCurrent: 'Política de Privacidad',
      eyebrow: 'Privacidad desde el Diseño',
      h1: 'Política de Privacidad',
      lead: 'Online Tools procesa tus archivos, tokens, fragmentos de código y cálculos directamente en tu navegador. Nunca subimos lo que introduces en las herramientas a nuestros servidores.',
      updatedLabel: 'Última actualización',
      updatedDate: 'Noviembre de 2026',
      highlights: [
        { value: '0', label: 'Archivos Subidos al Servidor' },
        { value: '100%', label: 'Procesamiento en Navegador' },
        { value: '0', label: 'Cuentas Requeridas' },
      ],
      sections: [
        {
          id: 'procesamiento-local',
          heading: '1. Procesamiento Local sin Subidas al Servidor',
          paragraphs: [
            'Todas las utilidades de Online Tools —incluidos formateadores JSON, depuradores JWT, generadores Basic Auth, comparadores de texto, editores de imágenes, divisores/unidores de PDF, visores HEIC, grabadores de pantalla y calculadoras— se ejecutan localmente en tu navegador mediante APIs web estándar.',
            'Cualquier dato que pegues, escribas, grabes o selecciones permanece en la memoria de tu pestaña y se descarta al limpiar o cerrar la pestaña.',
          ],
        },
        {
          id: 'almacenamiento-local',
          heading: '2. Almacenamiento Local y Caché Sin Conexión',
          paragraphs: [
            'Algunas preferencias se guardan únicamente en tu propio dispositivo mediante almacenamiento estándar del navegador:',
          ],
          bullets: [
            {
              label: 'Preferencia de Tema:',
              text: 'La selección de modo claro u oscuro se guarda en localStorage para recordar tu preferencia visual.',
            },
            {
              label: 'Estado de Calculadoras:',
              text: 'Algunas utilidades guardan temporalmente tu progreso en el navegador para evitar pérdidas tras una recarga accidental.',
            },
            {
              label: 'Caché de Service Worker:',
              text: 'Los recursos estáticos pueden almacenarse en la caché local del navegador para acelerar la carga y habilitar el uso sin conexión.',
            },
          ],
        },
        {
          id: 'analitica-anuncios',
          heading: '3. Analítica, Publicidad y Servicios de Terceros',
          paragraphs: [
            'Aunque tus datos de entrada nunca salen del navegador, este sitio estático emplea servicios estándar para medir visitas agregadas y sostener el alojamiento gratuito:',
          ],
          bullets: [
            {
              label: 'Google Analytics (GA4):',
              text: 'Mide estadísticas agregadas de visitas y rendimiento sin leer el contenido introducido en las herramientas.',
            },
            {
              label: 'Google AdSense:',
              text: 'Puede mostrar anuncios en páginas compatibles y utilizar cookies o identificadores similares según las políticas de publicidad de Google.',
            },
            {
              label: 'Infraestructura Estática:',
              text: 'El alojamiento estático y fuentes web implican registros técnicos estándar de conexión HTTP gestionados por el proveedor.',
            },
          ],
        },
        {
          id: 'tus-opciones',
          heading: '4. Tus Controles de Privacidad y Contacto',
          paragraphs: [
            'Puedes borrar localStorage y la caché del Service Worker en cualquier momento desde los ajustes de tu navegador, limitar las cookies de terceros o gestionar la personalización de anuncios de Google.',
            'Si tienes alguna pregunta sobre privacidad, puedes escribirnos desde la página de Contacto.',
          ],
        },
      ],
      actions: [
        { label: 'Explorar Herramientas', href: '/es/tools/', variant: 'primary' },
        { label: 'Contacto y Dudas', href: '/es/contact/', variant: 'tonal' },
      ],
      relatedHeading: 'Páginas Relacionadas',
      relatedLinks: [
        { label: 'Términos de Servicio', slug: 'terms' },
        { label: 'Contacto y Comentarios', slug: 'contact' },
        { label: 'Acerca de Online Tools', slug: 'about' },
      ],
    },
    fr: {
      title: 'Politique de Confidentialité | Online Tools — Outils Web',
      description:
        'Découvrez comment Online Tools protège votre vie privée : traitement 100 % local dans le navigateur, stockage local, Google Analytics, AdSense et vos choix.',
      keywords:
        'politique de confidentialité, vie privée online tools, outils locaux, cookies, Google Analytics, Google AdSense, localStorage',
      ogTitle: 'Politique de Confidentialité — Online Tools',
      breadcrumbHome: 'Accueil',
      breadcrumbCurrent: 'Politique de Confidentialité',
      eyebrow: 'Confidentialité par Conception',
      h1: 'Politique de Confidentialité',
      lead: 'Online Tools traite vos fichiers, jetons, extraits de code et calculs directement dans votre navigateur. Nous n’envoyons jamais vos données saisies vers nos serveurs.',
      updatedLabel: 'Dernière mise à jour',
      updatedDate: 'Novembre 2026',
      highlights: [
        { value: '0', label: 'Fichier Envoyé au Serveur' },
        { value: '100%', label: 'Traitement Navigateur' },
        { value: '0', label: 'Compte Requis' },
      ],
      sections: [
        {
          id: 'traitement-local',
          heading: '1. Traitement 100 % Local sans Envoi Serveur',
          paragraphs: [
            'Tous les utilitaires d’Online Tools — formateurs JSON, débogueurs JWT, générateurs Basic Auth, comparateurs de texte, éditeurs d’images, fusionneurs/diviseurs PDF, visionneuses HEIC, enregistreurs d’écran et calculateurs — s’exécutent localement dans votre navigateur via les API Web standard.',
            'Les données collées, saisies, enregistrées ou ouvertes depuis votre appareil restent en mémoire dans l’onglet et disparaissent lorsque vous réinitialisez l’outil ou fermez la page.',
          ],
        },
        {
          id: 'stockage-local',
          heading: '2. Stockage Navigateur et Cache Hors Ligne',
          paragraphs: [
            'Certaines préférences sont enregistrées uniquement sur votre appareil à l’aide du stockage navigateur standard :',
          ],
          bullets: [
            {
              label: 'Préférence de Thème :',
              text: 'Le choix entre mode clair et sombre est stocké dans localStorage pour vos prochaines visites.',
            },
            {
              label: 'État des Calculateurs :',
              text: 'Certains outils conservent localement votre saisie pour éviter toute perte après un rechargement accidentel.',
            },
            {
              label: 'Cache Service Worker :',
              text: 'Les ressources statiques peuvent être mises en cache localement pour accélérer l’ouverture et permettre un usage hors ligne.',
            },
          ],
        },
        {
          id: 'analytique-publicite',
          heading: '3. Analytique, Publicité et Services Tiers',
          paragraphs: [
            'Bien que vos données de travail ne quittent jamais le navigateur, ce site statique utilise des services standards pour mesurer l’audience globale et financer l’hébergement gratuit :',
          ],
          bullets: [
            {
              label: 'Google Analytics (GA4) :',
              text: 'Mesure les statistiques agrégées de fréquentation sans lire le contenu saisi dans les outils.',
            },
            {
              label: 'Google AdSense :',
              text: 'Peut afficher des annonces sur certaines pages et utiliser des cookies ou identifiants similaires conformément aux règles de Google.',
            },
            {
              label: 'Hébergement Statique :',
              text: 'La diffusion statique et le chargement des polices impliquent des journaux HTTP techniques gérés par l’hébergeur.',
            },
          ],
        },
        {
          id: 'vos-choix',
          heading: '4. Vos Contrôles et Contact',
          paragraphs: [
            'Vous pouvez effacer localStorage et le cache du Service Worker à tout moment depuis les paramètres de votre navigateur, bloquer les cookies tiers ou ajuster la personnalisation des annonces Google.',
            'Pour toute question sur la confidentialité, contactez-nous via notre page Contact.',
          ],
        },
      ],
      actions: [
        { label: 'Explorer les Outils', href: '/fr/tools/', variant: 'primary' },
        { label: 'Contact & Questions', href: '/fr/contact/', variant: 'tonal' },
      ],
      relatedHeading: 'Pages Associées',
      relatedLinks: [
        { label: 'Conditions d’Utilisation', slug: 'terms' },
        { label: 'Contact & Retours', slug: 'contact' },
        { label: 'À Propos d’Online Tools', slug: 'about' },
      ],
    },
  },
  terms: {
    en: {
      title: 'Terms of Service | Online Tools — Free Browser Utilities',
      description:
        'Terms of Service for Online Tools. Free client-side web utilities provided as-is for developers, students, and everyday browser productivity.',
      keywords:
        'terms of service, online tools terms, disclaimer, free web utilities, usage policy, liability',
      ogTitle: 'Terms of Service — Online Tools',
      breadcrumbHome: 'Home',
      breadcrumbCurrent: 'Terms of Service',
      eyebrow: 'Fair, Transparent Terms',
      h1: 'Terms of Service',
      lead: 'By accessing or using Online Tools, you agree to these straightforward terms governing our free browser-based utilities and educational guides.',
      updatedLabel: 'Last updated',
      updatedDate: 'November 2026',
      highlights: [
        { value: 'Free', label: 'No Subscription Tiers' },
        { value: 'As-Is', label: 'Standard Utility Warranty' },
        { value: 'Yours', label: '100% Ownership of Outputs' },
      ],
      sections: [
        {
          id: 'acceptance-and-license',
          heading: '1. Permitted Use & Output Ownership',
          paragraphs: [
            'Online Tools provides free web utilities and reference guides for personal, educational, and commercial workflows. You retain full ownership and responsibility for any files, code, images, documents, or data you process or export through the site.',
            'You agree not to abuse site infrastructure, launch automated scraping or denial-of-service traffic, or attempt to interfere with service availability.',
          ],
        },
        {
          id: 'accuracy-disclaimer',
          heading: '2. Educational & Estimation Disclaimers',
          paragraphs: [
            'Financial, tax, fare, academic, and exam tools (such as Compound Interest, Next-Gen GST, MH Meter Price Calculator, Grade Calculator, and JEE Mains Mock Test practice) are built for quick estimation, practice, and informational purposes.',
            'Always verify mission-critical numbers, official government tariffs, tax filings, security credentials, and official exam answer keys against authoritative primary sources.',
          ],
        },
        {
          id: 'as-is-liability',
          heading: '3. Provided "As-Is" Without Warranty',
          paragraphs: [
            'All tools are provided "as is" and "as available" without express or implied warranties of merchantability, fitness for a particular purpose, or uninterrupted availability.',
            'Because processing occurs locally inside your browser, you are responsible for keeping backups of original files before resizing, merging, converting, or clearing local storage.',
          ],
        },
        {
          id: 'third-party-changes',
          heading: '4. External Links, Updates & Contact',
          paragraphs: [
            'Guides and utility pages may reference external documentation, vendor portals, or repositories. We are not responsible for third-party content or policies.',
            'We may update tools, guides, or these terms as the platform evolves. Questions or takedown/correction requests may be sent via our Contact page.',
          ],
        },
      ],
      actions: [
        { label: 'Explore All Tools', href: '/tools/', variant: 'primary' },
        { label: 'Read Privacy Policy', href: '/privacy/', variant: 'tonal' },
      ],
      relatedHeading: 'Related Pages',
      relatedLinks: [
        { label: 'Privacy Policy', slug: 'privacy' },
        { label: 'Contact & Feedback', slug: 'contact' },
        { label: 'About Online Tools', slug: 'about' },
      ],
    },
    es: {
      title: 'Términos de Servicio | Online Tools — Herramientas Web',
      description:
        'Términos de servicio de Online Tools. Utilidades web gratuitas en el navegador ofrecidas tal cual para desarrolladores, estudiantes y productividad diaria.',
      keywords:
        'términos de servicio, condiciones de uso, exención de responsabilidad, utilidades web gratuitas',
      ogTitle: 'Términos de Servicio — Online Tools',
      breadcrumbHome: 'Inicio',
      breadcrumbCurrent: 'Términos de Servicio',
      eyebrow: 'Condiciones Claras y Transparentes',
      h1: 'Términos de Servicio',
      lead: 'Al utilizar Online Tools aceptas estas condiciones sencillas que regulan el uso de nuestras utilidades gratuitas en el navegador y guías técnicas.',
      updatedLabel: 'Última actualización',
      updatedDate: 'Noviembre de 2026',
      highlights: [
        { value: 'Gratis', label: 'Sin Suscripciones' },
        { value: 'Tal Cual', label: 'Uso sin Garantías' },
        { value: 'Tuyos', label: 'Control Total de Archivos' },
      ],
      sections: [
        {
          id: 'uso-permitido',
          heading: '1. Uso Permitido y Propiedad de Resultados',
          paragraphs: [
            'Online Tools ofrece herramientas web gratuitas para uso personal, educativo y profesional. Conservas el 100 % de los derechos y la responsabilidad sobre los archivos, textos, imágenes o códigos que proceses y descargues.',
            'Te comprometes a no sobrecargar la infraestructura mediante tráfico automatizado abusivo ni intentar interferir en la disponibilidad del sitio.',
          ],
        },
        {
          id: 'exactitud-calculadoras',
          heading: '2. Descargo sobre Cálculos y Estimaciones',
          paragraphs: [
            'Las calculadoras financieras, fiscales, de tarifas o académicas se proporcionan con fines informativos, educativos y de estimación rápida.',
            'Para declaraciones oficiales, operaciones financieras críticas o verificación regulatoria, confirma siempre los resultados con fuentes oficiales.',
          ],
        },
        {
          id: 'disponibilidad',
          heading: '3. Servicio "Tal Cual" y Copias de Seguridad',
          paragraphs: [
            'Las herramientas se ofrecen "tal cual" y "según disponibilidad", sin garantías expresas o implícitas de funcionamiento ininterrumpido.',
            'Dado que el procesamiento ocurre localmente en tu navegador, te recomendamos conservar copias de respaldo de tus archivos originales antes de editar o limpiar datos.',
          ],
        },
        {
          id: 'cambios-contacto',
          heading: '4. Enlaces Externos, Cambios y Contacto',
          paragraphs: [
            'Podemos actualizar herramientas, guías o estos términos cuando sea necesario. Si detectas un error o necesitas ponerte en contacto con el mantenedor, visita nuestra página de Contacto.',
          ],
        },
      ],
      actions: [
        { label: 'Explorar Herramientas', href: '/es/tools/', variant: 'primary' },
        { label: 'Política de Privacidad', href: '/es/privacy/', variant: 'tonal' },
      ],
      relatedHeading: 'Páginas Relacionadas',
      relatedLinks: [
        { label: 'Política de Privacidad', slug: 'privacy' },
        { label: 'Contacto y Comentarios', slug: 'contact' },
        { label: 'Acerca de Online Tools', slug: 'about' },
      ],
    },
    fr: {
      title: 'Conditions d’Utilisation | Online Tools — Outils Gratuits',
      description:
        'Conditions d’utilisation d’Online Tools. Outils web gratuits côté client fournis en l’état pour les développeurs, les étudiants et la productivité.',
      keywords:
        'conditions utilisation, mentions légales, avertissement, outils gratuits navigateur',
      ogTitle: 'Conditions d’Utilisation — Online Tools',
      breadcrumbHome: 'Accueil',
      breadcrumbCurrent: 'Conditions d’Utilisation',
      eyebrow: 'Règles Simples et Transparentes',
      h1: 'Conditions d’Utilisation',
      lead: 'En utilisant Online Tools, vous acceptez ces conditions simples encadrant l’accès à nos utilitaires navigateur gratuits et à nos guides techniques.',
      updatedLabel: 'Dernière mise à jour',
      updatedDate: 'Novembre 2026',
      highlights: [
        { value: 'Gratuit', label: 'Aucun Abonnement' },
        { value: 'En l’état', label: 'Sans Garantie' },
        { value: 'À vous', label: 'Propriété des Fichiers' },
      ],
      sections: [
        {
          id: 'utilisation-autorisee',
          heading: '1. Utilisation Autorisée et Propriété',
          paragraphs: [
            'Online Tools met gratuitement des utilitaires web à disposition pour un usage personnel, éducatif ou professionnel. Vous conservez l’entière propriété et responsabilité des fichiers, images, codes ou textes exportés.',
            'Vous vous engagez à ne pas surcharger l’infrastructure par du scraping abusif ni tenter de perturber le service.',
          ],
        },
        {
          id: 'exactitude-calculs',
          heading: '2. Avertissement sur les Estimations',
          paragraphs: [
            'Les calculateurs financiers, fiscaux, tarifaires ou académiques sont fournis à titre purement informatif et éducatif.',
            'Vérifiez toujours les chiffres critiques, barèmes officiels et déclarations réglementaires auprès des organismes compétents.',
          ],
        },
        {
          id: 'en-letat',
          heading: '3. Fourniture « En l’État » et Sauvegardes',
          paragraphs: [
            'Les outils sont fournis « en l’état » et « selon disponibilité », sans garantie de disponibilité permanente ni d’absence d’erreurs.',
            'Le traitement s’effectuant dans votre navigateur, veillez à conserver une copie de sauvegarde de vos fichiers originaux.',
          ],
        },
        {
          id: 'liens-et-contact',
          heading: '4. Liens Externes, Évolutions et Contact',
          paragraphs: [
            'Nous pouvons faire évoluer ces outils, guides et conditions. Pour toute demande ou signalement, utilisez notre page Contact.',
          ],
        },
      ],
      actions: [
        { label: 'Explorer les Outils', href: '/fr/tools/', variant: 'primary' },
        { label: 'Confidentialité', href: '/fr/privacy/', variant: 'tonal' },
      ],
      relatedHeading: 'Pages Associées',
      relatedLinks: [
        { label: 'Politique de Confidentialité', slug: 'privacy' },
        { label: 'Contact & Retours', slug: 'contact' },
        { label: 'À Propos d’Online Tools', slug: 'about' },
      ],
    },
  },
  contact: {
    en: {
      title: 'Contact & Feedback | Online Tools — Support & Bug Reports',
      description:
        'Contact the Online Tools maintainer Nitin Kanade to report a bug, suggest a new browser utility, or ask questions about privacy and accessibility.',
      keywords:
        'contact online tools, bug report, feature request, Nitin Kanade, GitHub issues, support',
      ogTitle: 'Contact & Feedback — Online Tools',
      breadcrumbHome: 'Home',
      breadcrumbCurrent: 'Contact & Feedback',
      eyebrow: 'Direct Maintainer Channels',
      h1: 'Contact & Feedback',
      lead: 'Found a bug on mobile, noticed a calculation edge case, or want to suggest a privacy-first utility? Reach out directly using any channel below.',
      updatedLabel: 'Maintained by',
      updatedDate: AUTHOR_NAME,
      highlights: [
        { value: 'GitHub', label: 'Public Bug & Feature Tracker' },
        { value: 'Email', label: 'Direct Inquiries' },
        { value: '1–3d', label: 'Typical Response Window' },
      ],
      channels: [
        {
          title: 'Report a Bug or Request a Tool',
          description:
            'Open a public issue on GitHub with the tool URL, browser/device details, and reproduction steps so fixes benefit everyone.',
          actionLabel: 'Open GitHub Issues',
          href: 'https://github.com/ni18-in/online-tools/issues',
          external: true,
        },
        {
          title: 'Direct Email',
          description:
            'For privacy inquiries, partnership questions, accessibility feedback, or content corrections, send an email directly.',
          actionLabel: 'contact@online-tools.ni18.in',
          href: 'mailto:contact@online-tools.ni18.in',
        },
        {
          title: 'Connect with the Creator',
          description:
            'Follow updates or reach out professionally to Nitin Kanade (ni18) on LinkedIn.',
          actionLabel: 'View LinkedIn Profile',
          href: AUTHOR_URL,
          external: true,
        },
      ],
      sections: [
        {
          id: 'helpful-bug-details',
          heading: 'What Helps Us Fix Issues Faster',
          paragraphs: [
            'Because Online Tools runs client-side with zero server telemetry on your inputs, sharing context makes debugging much faster:',
          ],
          bullets: [
            { label: 'Tool URL:', text: 'Exact route (and language, e.g. EN / ES / FR).' },
            { label: 'Device & Browser:', text: 'Viewport size, OS, and browser version.' },
            { label: 'Reproduction Steps:', text: 'Non-sensitive sample input or screenshot showing the issue.' },
          ],
        },
      ],
      actions: [
        { label: 'Explore All Tools', href: '/tools/', variant: 'primary' },
        { label: 'About Online Tools', href: '/about/', variant: 'tonal' },
      ],
      relatedHeading: 'Related Pages',
      relatedLinks: [
        { label: 'Privacy Policy', slug: 'privacy' },
        { label: 'Terms of Service', slug: 'terms' },
        { label: 'About Online Tools', slug: 'about' },
      ],
    },
    es: {
      title: 'Contacto y Comentarios | Online Tools — Soporte y Mejoras',
      description:
        'Contacta con Nitin Kanade, creador de Online Tools, para reportar errores, sugerir herramientas web o resolver dudas sobre privacidad y accesibilidad.',
      keywords:
        'contacto online tools, reportar error, sugerencia herramienta, Nitin Kanade, soporte',
      ogTitle: 'Contacto y Comentarios — Online Tools',
      breadcrumbHome: 'Inicio',
      breadcrumbCurrent: 'Contacto y Comentarios',
      eyebrow: 'Canales Directos con el Mantenedor',
      h1: 'Contacto y Comentarios',
      lead: '¿Encontraste un fallo en móvil, un error de cálculo o quieres proponer una nueva utilidad sin subidas al servidor? Escríbenos por cualquiera de estos medios.',
      updatedLabel: 'Mantenido por',
      updatedDate: AUTHOR_NAME,
      highlights: [
        { value: 'GitHub', label: 'Seguimiento de Errores' },
        { value: 'Email', label: 'Consultas Directas' },
        { value: '1–3d', label: 'Tiempo Estimado' },
      ],
      channels: [
        {
          title: 'Reportar un Error o Pedir una Herramienta',
          description:
            'Abre una incidencia en GitHub indicando la URL de la herramienta, tu navegador/dispositivo y los pasos para reproducir el problema.',
          actionLabel: 'Abrir GitHub Issues',
          href: 'https://github.com/ni18-in/online-tools/issues',
          external: true,
        },
        {
          title: 'Correo Electrónico Directo',
          description:
            'Para consultas sobre privacidad, accesibilidad o correcciones de contenido, escribe directamente por correo.',
          actionLabel: 'contact@online-tools.ni18.in',
          href: 'mailto:contact@online-tools.ni18.in',
        },
        {
          title: 'Perfil del Creador',
          description: 'Conecta profesionalmente con Nitin Kanade (ni18) en LinkedIn.',
          actionLabel: 'Ver Perfil en LinkedIn',
          href: AUTHOR_URL,
          external: true,
        },
      ],
      sections: [
        {
          id: 'detalles-utiles',
          heading: 'Qué Incluir al Reportar un Fallo',
          paragraphs: [
            'Como todas las utilidades funcionan localmente sin registrar tus entradas, estos detalles agilizan cualquier solución:',
          ],
          bullets: [
            { label: 'URL exacta:', text: 'Ruta e idioma (ES / EN / FR).' },
            { label: 'Dispositivo y navegador:', text: 'Sistema operativo, navegador y tamaño de pantalla.' },
            { label: 'Pasos de reproducción:', text: 'Ejemplo no sensible que muestre el comportamiento inesperado.' },
          ],
        },
      ],
      actions: [
        { label: 'Explorar Herramientas', href: '/es/tools/', variant: 'primary' },
        { label: 'Acerca de Online Tools', href: '/es/about/', variant: 'tonal' },
      ],
      relatedHeading: 'Páginas Relacionadas',
      relatedLinks: [
        { label: 'Política de Privacidad', slug: 'privacy' },
        { label: 'Términos de Servicio', slug: 'terms' },
        { label: 'Acerca de Online Tools', slug: 'about' },
      ],
    },
    fr: {
      title: 'Contact et Retours | Online Tools — Support et Suggestions',
      description:
        'Contactez Nitin Kanade, créateur d’Online Tools, pour signaler un bug, proposer un nouvel outil navigateur ou poser une question sur la confidentialité.',
      keywords:
        'contact online tools, signaler bug, suggestion outil, Nitin Kanade, support',
      ogTitle: 'Contact et Retours — Online Tools',
      breadcrumbHome: 'Accueil',
      breadcrumbCurrent: 'Contact et Retours',
      eyebrow: 'Canaux Directs avec le Mainteneur',
      h1: 'Contact et Retours',
      lead: 'Vous avez repéré un bug sur mobile, une erreur de calcul ou une idée d’outil respectueux de la vie privée ? Contactez-nous via l’un des canaux ci-dessous.',
      updatedLabel: 'Maintenu par',
      updatedDate: AUTHOR_NAME,
      highlights: [
        { value: 'GitHub', label: 'Suivi Bugs & Idées' },
        { value: 'Email', label: 'Messages Directs' },
        { value: '1–3j', label: 'Délai Habituel' },
      ],
      channels: [
        {
          title: 'Signaler un Bug ou Proposer un Outil',
          description:
            'Ouvrez un ticket sur GitHub avec l’URL de l’outil, votre navigateur et les étapes pour reproduire le problème.',
          actionLabel: 'Ouvrir GitHub Issues',
          href: 'https://github.com/ni18-in/online-tools/issues',
          external: true,
        },
        {
          title: 'Courriel Direct',
          description:
            'Pour toute question sur la confidentialité, l’accessibilité ou une correction éditoriale, envoyez un e-mail.',
          actionLabel: 'contact@online-tools.ni18.in',
          href: 'mailto:contact@online-tools.ni18.in',
        },
        {
          title: 'Profil du Créateur',
          description: 'Retrouvez Nitin Kanade (ni18) sur LinkedIn.',
          actionLabel: 'Voir le Profil LinkedIn',
          href: AUTHOR_URL,
          external: true,
        },
      ],
      sections: [
        {
          id: 'informations-utiles',
          heading: 'Informations Utiles pour Corriger un Bug',
          paragraphs: [
            'Comme nos outils s’exécutent localement sans télémétrie sur vos saisies, ces éléments nous aident à reproduire vite :',
          ],
          bullets: [
            { label: 'URL exacte :', text: 'Page concernée et langue (FR / EN / ES).' },
            { label: 'Appareil et navigateur :', text: 'Système, navigateur et largeur d’écran.' },
            { label: 'Étapes de reproduction :', text: 'Exemple non sensible illustrant l’anomalie.' },
          ],
        },
      ],
      actions: [
        { label: 'Explorer les Outils', href: '/fr/tools/', variant: 'primary' },
        { label: 'À Propos d’Online Tools', href: '/fr/about/', variant: 'tonal' },
      ],
      relatedHeading: 'Pages Associées',
      relatedLinks: [
        { label: 'Politique de Confidentialité', slug: 'privacy' },
        { label: 'Conditions d’Utilisation', slug: 'terms' },
        { label: 'À Propos d’Online Tools', slug: 'about' },
      ],
    },
  },
};

export function getInfoPageData(kind: InfoPageKind, lang: Locale): {
  copy: InfoPageCopy;
  altLinks: Record<Locale, string>;
  seo: SeoProps;
} {
  const c = COPY[kind][lang];
  const alts = infoAltLinks(kind);
  const url = alts[lang];
  const homeUrl = lang === 'en' ? `${SITE_URL}/` : `${SITE_URL}/${lang}/`;

  const seo: SeoProps = {
    title: c.title,
    description: c.description,
    keywords: c.keywords,
    canonical: url,
    hreflang: [
      { hreflang: 'en', href: alts.en },
      { hreflang: 'es', href: alts.es },
      { hreflang: 'fr', href: alts.fr },
      { hreflang: 'x-default', href: alts.en },
    ],
    og: {
      type: 'website',
      url,
      title: c.ogTitle,
      description: c.description,
      image: DEFAULT_OG_IMAGE,
      siteName: SITE_NAME,
      locale: OG_LOCALE[lang],
    },
    twitter: {
      card: 'summary_large_image',
      url,
      title: c.ogTitle,
      description: c.description,
      image: DEFAULT_OG_IMAGE,
    },
    jsonLd: [
      {
        '@context': 'https://schema.org',
        '@type': kind === 'contact' ? 'ContactPage' : 'WebPage',
        name: c.h1,
        description: c.description,
        url,
        inLanguage: lang,
        author: AUTHOR_PERSON_SCHEMA,
        publisher: ORGANIZATION_SCHEMA,
      },
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: c.breadcrumbHome, item: homeUrl },
          { '@type': 'ListItem', position: 2, name: c.breadcrumbCurrent },
        ],
      },
    ],
  };

  return { copy: c, altLinks: alts, seo };
}
