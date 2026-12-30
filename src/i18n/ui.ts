export type Locale = 'en' | 'es';

export const DEFAULT_LOCALE: Locale = 'en';

export const SITE = {
  name: 'Bincat',
  author: 'Adrián HM',
  url: 'https://bincat.me',
  github: 'https://github.com/adrhem',
  linkedin: 'https://www.linkedin.com/in/adrhem/',
} as const;

export const UI = {
  en: {
    siteTitle: 'Bincat',
    siteDescription: 'Personal site, projects, and blog of Adrián HM — software engineer, open-source advocate, and homelab enthusiast.',
    nav: {
      blog: 'Blog',
      projects: 'Projects',
      about: 'About',
      switchLang: 'ES',
      switchLangLabel: 'Cambiar a español',
      toggleTheme: 'Toggle color theme',
    },
    home: {
      greeting: 'Hello! You found my shop of strange and wonderful things.',
      intro:
        'I’m Adrián, a software engineer building for the web, mobile, and self-hosted homelabs. Open-source advocate, music lover, coffee drinker, and cat person.',
      ctaProjects: 'Explore projects',
      ctaAbout: 'More about me',
      latestPosts: 'Latest writing',
      featuredProjects: 'Selected projects',
      viewAll: 'View all',
    },
    blog: {
      title: 'Blog',
      subtitle: 'Notes on software engineering, open-source apps, homelabs, and things I build along the way.',
      backToBlog: '← Back to blog',
      rss: 'RSS feed',
      publishedOn: 'Published',
      empty: 'No posts yet.',
    },
    projects: {
      title: 'Projects',
      subtitle: 'Open-source apps, self-hosted setups, and tools I build and use every day.',
      source: 'Source code',
      website: 'Website',
      appStore: 'App Store',
    },
    about: {
      title: 'About',
      subtitle: 'Software engineer, open-source believer, melophile, and homelab tinkerer.',
      whyBincatTitle: 'Why “bincat”?',
      findMeTitle: 'Elsewhere',
    },
    notFound: {
      title: 'Page not found',
      message: 'Nothing here—just an empty binary and a curious cat.',
      backHome: 'Back to home',
    },
    footer: {
      rss: 'RSS',
    },
  },
  es: {
    siteTitle: 'Bincat',
    siteDescription: 'Sitio personal, proyectos y blog de Adrián HM — ingeniero de software, entusiasta del open-source y los homelabs.',
    nav: {
      blog: 'Blog',
      projects: 'Proyectos',
      about: 'Acerca de',
      switchLang: 'EN',
      switchLangLabel: 'Switch to English',
      toggleTheme: 'Cambiar tema de color',
    },
    home: {
      greeting: '¡Hola! Encontraste mi tienda de cosas extrañas y maravillosas.',
      intro:
        'Soy Adrián, ingeniero de software enfocado en web, móvil y homelabs self-hosted. Creyente del open-source, melómano, cafetero y fan de los gatos.',
      ctaProjects: 'Ver proyectos',
      ctaAbout: 'Más sobre mí',
      latestPosts: 'Últimas entradas',
      featuredProjects: 'Proyectos destacados',
      viewAll: 'Ver todo',
    },
    blog: {
      title: 'Blog',
      subtitle: 'Notas sobre ingeniería de software, apps open-source, homelabs y cosas que voy construyendo.',
      backToBlog: '← Volver al blog',
      rss: 'Feed RSS',
      publishedOn: 'Publicado el',
      empty: 'Aún no hay entradas.',
    },
    projects: {
      title: 'Proyectos',
      subtitle: 'Apps open-source, configuraciones self-hosted y herramientas que construyo y uso a diario.',
      source: 'Código fuente',
      website: 'Sitio web',
      appStore: 'App Store',
    },
    about: {
      title: 'Acerca de',
      subtitle: 'Ingeniero de software, creyente del open-source, melómano y apasionado de los homelabs.',
      whyBincatTitle: '¿Por qué «bincat»?',
      findMeTitle: 'En otros lados',
    },
    notFound: {
      title: 'Página no encontrada',
      message: 'No hay nada por aquí: solo un binario vacío y un gato curioso.',
      backHome: 'Volver al inicio',
    },
    footer: {
      rss: 'RSS',
    },
  },
} as const;

export function localePath(locale: Locale, path = '/'): string {
  const normalized = path.startsWith('/') ? path : `/${path}`;
  if (locale === DEFAULT_LOCALE) return normalized;
  return normalized === '/' ? '/es/' : `/es${normalized}`;
}

export function switchLocalePath(pathname: string, currentLocale: Locale): string {
  if (currentLocale === 'en') {
    const clean = pathname === '/' ? '' : pathname;
    return clean ? `/es${clean}` : '/es/';
  }
  const stripped = pathname.replace(/^\/es(\/|$)/, '/');
  return stripped || '/';
}

export function formatDate(date: Date, locale: Locale): string {
  return new Intl.DateTimeFormat(locale === 'es' ? 'es-MX' : 'en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  }).format(date);
}
