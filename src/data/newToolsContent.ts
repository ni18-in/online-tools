import type { Props as SeoProps } from '../components/Seo.astro';
import type { Locale } from './i18n';
import { SITE_URL } from './site';
import { getTool, makeFaqSchema, makeHowToSchema, toolSeo } from './tools';

export interface GuideBundle {
  guideTitle: string;
  guideIntro: string;
  stepsTitle: string;
  featuresTitle: string;
  faqTitle: string;
  steps: { title: string; description: string }[];
  features: { icon: string; title: string; description: string }[];
  faqs: { question: string; answer: string }[];
}

const OG_LOCALE: Record<Locale, string> = { en: 'en_US', es: 'es_ES', fr: 'fr_FR' };

export function getExamPhotoPageConfig(lang: Locale): {
  seo: SeoProps;
  altLinks: Record<Locale, string>;
  guide: GuideBundle;
} {
  const tool = getTool('exam-photo-signature-maker')!;
  const urls: Record<Locale, string> = {
    en: `${SITE_URL}/tools/exam-photo-signature-maker/`,
    es: `${SITE_URL}/es/tools/redimensionador-foto-firma-examen/`,
    fr: `${SITE_URL}/fr/tools/redimensionneur-photo-signature-examen/`,
  };

  const localized: Record<
    Locale,
    {
      title: string;
      description: string;
      keywords: string;
      appName: string;
      howToName: string;
      howToDesc: string;
      guide: GuideBundle;
    }
  > = {
    en: {
      title: 'Exam Photo & Signature Resizer | Exact KB & Dimensions Free',
      description:
        'Free offline exam photo and signature resizer for SSC, UPSC, JEE, NEET & passports. Set pixels, compress to target KB, clean ink & add Name/Date strip.',
      keywords:
        'exam photo resizer, signature resizer, ssc photo resize 20kb to 50kb, upsc photo resizer, jee photo date name maker, passport photo size compressor',
      appName: 'Exam & Portal Photo + Signature Resizer',
      howToName: 'How to Resize Exam Photos and Signatures to Exact KB',
      howToDesc:
        'Step-by-step instructions to crop, add optional Name/Date strips, and compress photos or signatures to portal KB limits offline.',
      guide: {
        guideTitle: 'Resize Exam Photos & Signatures Without Uploading IDs',
        guideIntro:
          'Online admission and job portals reject uploads over strict pixel dimensions or KB bounds. Prepare compliant portrait photos and clean signatures right in your browser memory.',
        stepsTitle: 'Step-by-Step Instructions',
        featuresTitle: 'Key Features & Benefits',
        faqTitle: 'Frequently Asked Questions',
        steps: [
          {
            title: 'Select Your Portrait or Signature Image',
            description: 'Upload any JPG, PNG, or WebP photo from your phone or PC, paste from clipboard, or test with the built-in sample photo/signature.',
          },
          {
            title: 'Pick an Official Portal Preset or Custom Bounds',
            description: 'Select SSC/IBPS (200×230 px, 20–50 KB), UPSC (350×350 px), JEE/NEET, Passport 2×2", or type exact Min/Max KB and pixel targets.',
          },
          {
            title: 'Frame, Clean Signature Ink & Add Name/Date Strip',
            description: 'Zoom, pan, rotate, toggle High-Contrast Ink Cleanup for paper signatures, or append a crisp white Name + Date of Photo (DOP) strip at the bottom.',
          },
          {
            title: 'Optimize & Download Exam-Ready File',
            description: 'Click Optimize to binary-search the highest image quality inside your target KB window and download immediately.',
          },
        ],
        features: [
          { icon: '🔒', title: 'Zero Server Uploads', description: 'Identity photos and signatures never leave your device.' },
          { icon: '🎯', title: 'Target Min–Max KB Fitting', description: 'Binary-searches JPEG/WebP quality to stay cleanly inside strict portal limits.' },
          { icon: '✒️', title: 'Signature Ink Cleaner', description: 'Removes gray paper backgrounds and boosts ink contrast on pure white.' },
          { icon: '🪪', title: 'Name & DOP Caption Bar', description: 'Prints centered uppercase candidate Name and Date cleanly at the bottom edge.' },
        ],
        faqs: [
          {
            question: 'Are my passport photos or signatures uploaded anywhere?',
            answer: 'No. All resizing, ink cleanup, Name/Date stamping, and KB optimization run locally on HTML5 Canvas in your browser.',
          },
          {
            question: 'Why did my PNG output stay above the Max KB target?',
            answer: 'PNG uses lossless compression, so large dimensions cannot shrink below a fixed floor. Switch Output Format to JPG (accepted by almost all exam portals) to hit 10–50 KB targets cleanly.',
          },
          {
            question: 'How does the Name & Photo Date strip work?',
            answer: 'Checking "Add Candidate Name & Date Strip" reserves a clean white footer band inside the final pixel height so your portrait does not exceed portal pixel dimensions.',
          },
        ],
      },
    },
    es: {
      title: 'Redimensionador Foto y Firma de Examen | KB y Píxeles Gratis',
      description:
        'Ajusta fotos y firmas para exámenes y portales en el navegador. Configura píxeles exactos, peso en KB, limpieza de tinta y franja con nombre sin subidas.',
      keywords:
        'redimensionar foto examen, ajustar firma 20kb, foto carnet peso exacto, reducir foto pasaporte sin subir, limpiador de firma',
      appName: 'Redimensionador de Foto y Firma para Exámenes',
      howToName: 'Cómo Redimensionar Fotos y Firmas a KB y Píxeles Exactos',
      howToDesc: 'Guía rápida para recortar, limpiar tinta de firma y ajustar el tamaño exacto en KB localmente.',
      guide: {
        guideTitle: 'Prepara Fotos de Carnet y Firmas sin Subir Documentos',
        guideIntro:
          'Los portales de becas, oposiciones y trámites oficiales exigen medidas exactas en píxeles y un rango estricto de kilobytes. Prepara tus archivos al instante desde tu navegador.',
        stepsTitle: 'Instrucciones Paso a Paso',
        featuresTitle: 'Funciones Principales',
        faqTitle: 'Preguntas Frecuentes',
        steps: [
          {
            title: 'Carga tu Foto o Firma',
            description: 'Sube una imagen JPG, PNG o WebP desde tu equipo o móvil, pega desde el portapapeles o prueba con los ejemplos integrados.',
          },
          {
            title: 'Elige un Preajuste o Medidas Propias',
            description: 'Selecciona un formato predefinido o define el ancho, alto en píxeles y límites Mín./Máx. en KB.',
          },
          {
            title: 'Encuadra, Limpia Tinta o Añade Nombre y Fecha',
            description: 'Ajusta zoom, rotación y desplazamiento, activa la limpieza de tinta sobre papel blanco o añade una banda inferior con nombre y fecha.',
          },
          {
            title: 'Optimiza y Descarga',
            description: 'La búsqueda binaria encuentra la máxima calidad visual dentro del peso permitido y genera la descarga directa.',
          },
        ],
        features: [
          { icon: '🔒', title: 'Privacidad 100 % Local', description: 'Tus retratos y firmas nunca se envían a ningún servidor externo.' },
          { icon: '🎯', title: 'Peso Exacto en KB', description: 'Ajuste automático de compresión JPG/WebP dentro del rango mínimo y máximo.' },
          { icon: '✒️', title: 'Limpiador de Firmas', description: 'Elimina sombras grises del papel dejando trazos nítidos sobre fondo blanco.' },
          { icon: '🪪', title: 'Franja de Nombre y Fecha', description: 'Inserta nombre en mayúsculas y fecha dentro de las medidas finales sin pasarse de píxeles.' },
        ],
        faqs: [
          {
            question: '¿Se suben mis documentos o firmas a algún servidor?',
            answer: 'Nunca. Todo se dibuja y comprime en la memoria de tu navegador mediante HTML5 Canvas.',
          },
          {
            question: '¿Por qué en PNG no baja del límite máximo de KB?',
            answer: 'El formato PNG es sin pérdida y tiene un peso mínimo estructural mayor. Cambia el formato de salida a JPG para cumplir límites de 20–50 KB.',
          },
        ],
      },
    },
    fr: {
      title: 'Redimensionneur Photo & Signature Examen | Ko Exact Gratuit',
      description:
        'Ajustez vos photos et signatures pour concours et portails sans envoi serveur. Dimensions en pixels, poids en Ko, nettoyage d’encre et bandeau Nom/Date.',
      keywords:
        'redimensionner photo examen, compresser signature 20 ko, photo passeport poids exact, nettoyer signature fond blanc, sans envoi serveur',
      appName: 'Redimensionneur Photo et Signature d’Examen',
      howToName: 'Comment Ajuster une Photo ou Signature au Poids Ko Exact',
      howToDesc: 'Étapes pour recadrer, nettoyer une signature et optimiser la taille en Ko hors ligne.',
      guide: {
        guideTitle: 'Préparez Photos d’Identité et Signatures en Privé',
        guideIntro:
          'Les portails d’inscription, visas et concours imposent des dimensions en pixels et un poids en Ko très stricts. Créez des fichiers conformes localement sans exposer vos justificatifs.',
        stepsTitle: 'Instructions Étape par Étape',
        featuresTitle: 'Points Forts',
        faqTitle: 'Questions Fréquentes',
        steps: [
          {
            title: 'Importez Votre Photo ou Signature',
            description: 'Choisissez un fichier JPG, PNG ou WebP, collez depuis le presse-papiers ou utilisez les exemples fournis.',
          },
          {
            title: 'Sélectionnez un Préréglage ou Saisissez Vos Limites',
            description: 'Choisissez un format standard ou indiquez largeur, hauteur et bornes Min/Max en Ko.',
          },
          {
            title: 'Recadrez, Nettoyez l’Encre ou Ajoutez Nom & Date',
            description: 'Réglez le zoom et la rotation, activez le contraste noir/blanc sur fond pur pour les signatures ou ajoutez le bandeau Nom/Date.',
          },
          {
            title: 'Optimisez et Téléchargez',
            description: 'L’algorithme cherche la meilleure qualité JPG/WebP respectant vos limites en Ko avant téléchargement.',
          },
        ],
        features: [
          { icon: '🔒', title: 'Zéro Envoi Serveur', description: 'Vos portraits et signatures restent exclusivement dans votre navigateur.' },
          { icon: '🎯', title: 'Ciblage Ko Précis', description: 'Recherche dichotomique de qualité pour respecter un plafond strict en Ko.' },
          { icon: '✒️', title: 'Nettoyage de Signature', description: 'Blanchit le papier gris et renforce l’encre pour des signatures nettes.' },
          { icon: '🪪', title: 'Bandeau Nom & Date', description: 'Intègre Nom et Date proprement dans la hauteur exacte demandée.' },
        ],
        faqs: [
          {
            question: 'Mes photos d’identité sont-elles stockées quelque part ?',
            answer: 'Jamais. Tout le traitement d’image s’exécute dans votre navigateur via HTML5 Canvas.',
          },
          {
            question: 'Pourquoi choisir JPG plutôt que PNG pour un petit poids en Ko ?',
            answer: 'Le format PNG sans perte produit des fichiers plus lourds. Passez en JPG pour descendre facilement entre 10 et 50 Ko.',
          },
        ],
      },
    },
  };

  const c = localized[lang];
  const seo = toolSeo(tool, {
    title: c.title,
    description: c.description,
    keywords: c.keywords,
    author: 'ni18',
    appSchema: {
      '@context': 'https://schema.org',
      '@type': 'WebApplication',
      name: c.appName,
      applicationCategory: 'MultimediaApplication',
      operatingSystem: 'Any',
      url: urls[lang],
      description: c.description,
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
    },
    extraJsonLd: [makeHowToSchema(c.howToName, c.howToDesc, c.guide.steps), makeFaqSchema(c.guide.faqs)],
  });
  seo.canonical = urls[lang];
  seo.og.url = urls[lang];
  seo.og.locale = OG_LOCALE[lang];
  if (seo.twitter) seo.twitter.url = urls[lang];

  return { seo, altLinks: urls, guide: c.guide };
}

export function getHarViewerPageConfig(lang: Locale): {
  seo: SeoProps;
  altLinks: Record<Locale, string>;
  guide: GuideBundle;
} {
  const tool = getTool('har-viewer-sanitizer')!;
  const urls: Record<Locale, string> = {
    en: `${SITE_URL}/tools/har-viewer-sanitizer/`,
    es: `${SITE_URL}/es/tools/visor-sanitizador-har/`,
    fr: `${SITE_URL}/fr/tools/visionneuse-assainisseur-har/`,
  };

  const localized: Record<
    Locale,
    {
      title: string;
      description: string;
      keywords: string;
      appName: string;
      howToName: string;
      howToDesc: string;
      guide: GuideBundle;
    }
  > = {
    en: {
      title: 'HAR File Viewer & Token Sanitizer | Inspect HTTP Logs Offline',
      description:
        'Inspect HTTP .har files, trace slow requests and 4xx/5xx errors, copy cURL, and redact JWTs, cookies & API keys 100% locally before sharing bug reports.',
      keywords:
        'har file viewer online, har sanitizer, redact tokens from har file, analyze har capture, http archive inspector offline',
      appName: 'HAR Network File Viewer & Token Sanitizer',
      howToName: 'How to Analyze and Sanitize a HAR File Locally',
      howToDesc:
        'Open .har captures, inspect request waterfalls, copy cURL commands, and scrub Bearer JWTs and cookies before attaching to tickets.',
      guide: {
        guideTitle: 'Inspect & Scrub Sensitive Secrets in .HAR Captures Offline',
        guideIntro:
          'Browser DevTools .har exports contain live Session Cookies, Authorization Bearer JWTs, and API keys. Inspect timelines locally and export a redacted .har before sharing with support or Jira.',
        stepsTitle: 'Step-by-Step Instructions',
        featuresTitle: 'Key Features & Benefits',
        faqTitle: 'Frequently Asked Questions',
        steps: [
          {
            title: 'Load Your .HAR File or Try the Sample',
            description: 'Drop an exported .har JSON recording onto the dropzone, paste raw JSON, or click Load Sample .HAR to explore immediately.',
          },
          {
            title: 'Review KPIs, Errors & Slow Endpoints',
            description: 'See total requests, payload transfer size, overall waterfall span, 4xx/5xx counts, and detected sensitive secrets.',
          },
          {
            title: 'Configure Redaction Rules & Download Clean .HAR',
            description: 'Keep header scrubbing, cookie cleanup, JWT/query parameter masking, or optional response body stripping enabled, then export a sanitized .har.',
          },
          {
            title: 'Inspect Headers & Copy cURL Commands',
            description: 'Filter by URL, status, or resource type, click Inspect on any row, view headers/query/body, or copy a ready-to-run cURL snippet.',
          },
        ],
        features: [
          { icon: '🛡️', title: 'JWT, Cookie & API-Key Scrubbing', description: 'Detects and replaces Authorization headers, Set-Cookie, Bearer tokens, and secret query parameters.' },
          { icon: '📉', title: 'Interactive Waterfall & Filters', description: 'Spot slow API endpoints (>400 ms) and 4xx/5xx failures on desktop and stacked mobile cards.' },
          { icon: '📋', title: 'One-Click Copy as cURL', description: 'Generate clean CLI cURL commands directly from inspected network entries.' },
          { icon: '🔒', title: 'Zero Server Exposure', description: 'Raw credentials and production traffic stay strictly inside browser memory.' },
        ],
        faqs: [
          {
            question: 'Does the HAR sanitizer upload my network recording anywhere?',
            answer: 'No. Parsing, secret detection, redaction, and clean .har JSON export run 100% locally inside your browser.',
          },
          {
            question: 'Which sensitive fields does it automatically redact?',
            answer: 'It targets Authorization, Proxy-Authorization, Cookie, Set-Cookie, X-API-Key/Auth headers, request/response cookie arrays, JWTs matching eyJ..., Bearer tokens, and common secret URL parameters.',
          },
          {
            question: 'Should I enable "Strip response body text"?',
            answer: 'Enable it when you only need URLs, status codes, headers, and timings — it prevents leaking private JSON responses and shrinks large .har captures.',
          },
        ],
      },
    },
    es: {
      title: 'Visor .HAR y Sanitizador de Tokens | Analiza HTTP Sin Subir',
      description:
        'Analiza archivos .har HTTP, filtra errores o latencias, copia cURL y censura JWT, cookies y claves API localmente en tu navegador antes de compartir logs.',
      keywords:
        'visor har online, sanitizador har, limpiar cookies tokens archivo har, analizar peticiones red har sin subir',
      appName: 'Visor de Archivos .HAR y Sanitizador de Tokens',
      howToName: 'Cómo Analizar y Sanitizar un Archivo .HAR en Local',
      howToDesc: 'Inspecciona capturas .har y elimina JWT, cookies y claves API antes de compartir reportes.',
      guide: {
        guideTitle: 'Inspecciona y Limpia Credenciales en Archivos .HAR sin Subidas',
        guideIntro:
          'Los archivos .har exportados desde DevTools suelen incluir cookies activas, tokens JWT Bearer y claves API. Analízalos sin riesgo en tu navegador y exporta una copia sanitizada.',
        stepsTitle: 'Instrucciones Paso a Paso',
        featuresTitle: 'Funciones Principales',
        faqTitle: 'Preguntas Frecuentes',
        steps: [
          {
            title: 'Carga o Pega tu Captura .HAR',
            description: 'Arrastra un archivo .har/.json, pega el JSON directamente o pulsa Cargar .HAR de Ejemplo.',
          },
          {
            title: 'Revisa Métricas, Errores y Secretos',
            description: 'Consulta el total de peticiones, tamaño transferido, errores 4xx/5xx y credenciales detectadas al instante.',
          },
          {
            title: 'Activa Reglas de Censura y Exporta',
            description: 'Oculta cabeceras sensibles, cookies, JWT en parámetros URL o cuerpos de respuesta y descarga el archivo limpio.',
          },
          {
            title: 'Inspecciona Cabeceras y Copia cURL',
            description: 'Filtra por URL, estado o tipo de recurso, abre cualquier entrada y copia el comando cURL equivalente.',
          },
        ],
        features: [
          { icon: '🛡️', title: 'Limpieza de JWT y Cookies', description: 'Enmascara automáticamente Authorization, Cookie, Set-Cookie, claves API y parámetros secretos.' },
          { icon: '📉', title: 'Cascada Visual y Filtros', description: 'Detecta endpoints lentos (>400 ms) y errores HTTP tanto en escritorio como en móvil.' },
          { icon: '📋', title: 'Copiar como cURL', description: 'Genera comandos cURL listos para depurar desde cualquier fila.' },
          { icon: '🔒', title: '100 % en Memoria Local', description: 'Ningún log de red sale de tu dispositivo.' },
        ],
        faqs: [
          {
            question: '¿Mis archivos .HAR con tokens se envían a algún servidor?',
            answer: 'Nunca. El análisis, la censura y la exportación del JSON ocurren localmente en el navegador.',
          },
          {
            question: '¿Qué secretos detecta el sanitizador automáticamente?',
            answer: 'Cabeceras Authorization/Cookie/X-API-Key, arreglos cookies[], cadenas Bearer/JWT (eyJ...) y parámetros de consulta confidenciales.',
          },
        ],
      },
    },
    fr: {
      title: 'Visionneuse .HAR et Masquage de Jetons | Analyse HTTP Locale',
      description:
        'Analysez des fichiers .har HTTP, tracez erreurs ou latences, copiez en cURL et masquez JWT, cookies et clés API localement avant de partager un rapport.',
      keywords:
        'visionneuse har en ligne, nettoyer fichier har, masquer jwt cookies har, analyser archive http local',
      appName: 'Visionneuse .HAR et Assainisseur de Jetons',
      howToName: 'Comment Analyser et Assainir un Fichier .HAR Localement',
      howToDesc: 'Inspectez vos captures .har et masquez JWT, cookies et clés API avant de partager un ticket.',
      guide: {
        guideTitle: 'Inspectez et Assainissez Vos Captures .HAR Hors Ligne',
        guideIntro:
          'Les exports .har de DevTools renferment des cookies de session, jetons JWT Bearer et clés API sensibles. Analysez-les localement et exportez une archive propre avant partage.',
        stepsTitle: 'Instructions Étape par Étape',
        featuresTitle: 'Points Forts',
        faqTitle: 'Questions Fréquentes',
        steps: [
          {
            title: 'Chargez ou Collez une Capture .HAR',
            description: 'Déposez un fichier .har/.json, collez le JSON brut ou testez avec Charger .HAR Exemple.',
          },
          {
            title: 'Consultez les Indicateurs Clés',
            description: 'Visualisez le nombre de requêtes, le volume transféré, la durée totale, les erreurs 4xx/5xx et les secrets détectés.',
          },
          {
            title: 'Réglez le Masquage et Exportez',
            description: 'Masquez en-têtes sensibles, cookies, JWT et paramètres d’URL, puis téléchargez le fichier .har assaini.',
          },
          {
            title: 'Inspectez les Entrées et Copiez cURL',
            description: 'Filtrez par URL, statut ou type, inspectez en-têtes et réponses ou copiez la commande cURL correspondante.',
          },
        ],
        features: [
          { icon: '🛡️', title: 'Masquage JWT, Cookies & Clés API', description: 'Remplace Authorization, Cookie, Set-Cookie, jetons Bearer et paramètres sensibles.' },
          { icon: '📉', title: 'Chronologie & Filtres Mobiles', description: 'Repérez les appels lents (>400 ms) et erreurs 4xx/5xx sur ordinateur comme sur mobile.' },
          { icon: '📋', title: 'Copier en cURL en 1 Clic', description: 'Rejouez n’importe quelle requête inspectée dans votre terminal.' },
          { icon: '🔒', title: 'Confidentialité Totale', description: 'Toutes les opérations restent dans la mémoire de votre onglet.' },
        ],
        faqs: [
          {
            question: 'Le fichier .HAR quitte-t-il mon navigateur ?',
            answer: 'Non, jamais. L’analyse et l’export nettoyé fonctionnent à 100 % côté client.',
          },
          {
            question: 'Puis-je alléger un gros fichier .HAR avant de l’envoyer ?',
            answer: 'Oui, cochez l’option de suppression des corps de réponse pour ne conserver que les en-têtes, URL, statuts et durées.',
          },
        ],
      },
    },
  };

  const c = localized[lang];
  const seo = toolSeo(tool, {
    title: c.title,
    description: c.description,
    keywords: c.keywords,
    author: 'ni18',
    appSchema: {
      '@context': 'https://schema.org',
      '@type': 'WebApplication',
      name: c.appName,
      applicationCategory: 'DeveloperApplication',
      operatingSystem: 'Any',
      url: urls[lang],
      description: c.description,
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
    },
    extraJsonLd: [makeHowToSchema(c.howToName, c.howToDesc, c.guide.steps), makeFaqSchema(c.guide.faqs)],
  });
  seo.canonical = urls[lang];
  seo.og.url = urls[lang];
  seo.og.locale = OG_LOCALE[lang];
  if (seo.twitter) seo.twitter.url = urls[lang];

  return { seo, altLinks: urls, guide: c.guide };
}
