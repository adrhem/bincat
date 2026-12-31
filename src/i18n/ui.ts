export type Locale = 'en' | 'es';

export const DEFAULT_LOCALE: Locale = 'en';

export const SITE = {
  name: 'Bincat',
  author: 'Adrián HM',
  url: 'https://bincat.me',
  github: 'https://github.com/adrhem',
  linkedin: 'https://www.linkedin.com/in/adrhem/',
  youtube: 'https://www.youtube.com/@bincatme',
} as const;

export const UI = {
  en: {
    siteTitle: 'Bincat',
    siteDescription:
      'Personal site, projects and blog of Adrián HM — software engineer, open-source advocate and homelab tinkerer.',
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
        'I’m Adrián, a software engineer building for the web, mobile and self-hosted homelabs. Open-source advocate, music lover, coffee drinker and cat person.',
      featuredProjects: 'Hand-made curated projects',
      latestPosts: 'Latest writing',
      viewAll: 'View all',
    },
    blog: {
      title: 'Blog',
      subtitle: 'Notes on software engineering, open-source apps, homelabs and whatever else breaks at 2 a.m.',
      backToBlog: '← Back to blog',
      rss: 'RSS feed',
      publishedOn: 'Published',
      empty: 'Nothing written yet. Check back after another cup of coffee.',
      audioTitle: 'Listen to this post (podcast)',
      audioNote: 'Audio generated with Google NotebookLM',
    },
    projects: {
      title: 'Projects',
      subtitle: 'Open-source apps, self-hosted setups and tools I actually build and use instead of paying another subscription.',
      source: 'GitHub repository',
      website: 'Website',
      appStore: 'App Store',
    },
    about: {
      title: 'About',
      subtitle: 'Software engineer, open-source believer, melophile and homelab tinkerer.',
      whyBincatTitle: 'Why “bincat”?',
      findMeTitle: 'Elsewhere',
    },
    notFound: {
      title: 'Page not found',
      message:
        'Technically a 404—though I’d rather blame 418 I’m a teapot. Either way, this page doesn’t exist and this server refuses to brew coffee.',
      backHome: 'Back to home',
    },
    footer: {
      rss: 'RSS',
    },
  },
  es: {
    siteTitle: 'Bincat',
    siteDescription:
      'Sitio personal, proyectos y blog de Adrián HM — ingeniero de software, entusiasta del open-source y los homelabs.',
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
        'Soy Adrián, ingeniero de software enfocado en web, móvil y homelabs self-hosted. Creyente del software libre, melómano, siempre cafeinado y fan de los gatos.',
      featuredProjects: 'Proyectos artesanales cocinados a mano',
      latestPosts: 'Últimas entradas',
      viewAll: 'Ver todo',
    },
    blog: {
      title: 'Blog',
      subtitle: 'Notas sobre ingeniería de software, apps open-source, homelabs y lo que se rompa a las 2 a. m.',
      backToBlog: '← Volver al blog',
      rss: 'Feed RSS',
      publishedOn: 'Publicado el',
      empty: 'Todavía no hay nada escrito. Vuelve después de otro café.',
      audioTitle: 'Escuchar este artículo (podcast)',
      audioNote: 'Audio generado con Google NotebookLM',
    },
    projects: {
      title: 'Proyectos',
      subtitle: 'Aplicaciones de software libre, configuraciones self-hosted y herramientas que prefiero construir a pagar otra suscripción.',
      source: 'Repositorio en GitHub',
      website: 'Sitio web',
      appStore: 'App Store',
    },
    about: {
      title: 'Acerca de',
      subtitle: 'Ingeniero de software, creyente del software libre, melómano y apasionado de los homelabs.',
      whyBincatTitle: '¿Por qué «bincat»?',
      findMeTitle: 'En otros lados',
    },
    notFound: {
      title: 'Página no encontrada',
      message:
        'Técnicamente es un 404, aunque preferiría culpar al 418 I’m a teapot. Como sea, esta página no existe y este servidor se niega a preparar café.',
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
