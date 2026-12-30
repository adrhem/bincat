import type { Locale } from '../i18n/ui';

export type ProjectPreviewId = 'salem' | 'capere' | 'piggy-stash' | 'postgres';

export interface ProjectItem {
  id: ProjectPreviewId;
  name: string;
  primaryUrl: string;
  githubUrl: string;
  websiteUrl?: string;
  appStoreUrl?: string;
  featured?: boolean;
  tags: string[];
  summary: Record<Locale, string>;
  paragraphs: Record<Locale, string[]>;
}

export const PROJECTS: ProjectItem[] = [
  {
    id: 'piggy-stash',
    name: 'piggy-stash',
    primaryUrl: 'https://github.com/adrhem/piggy-stash',
    githubUrl: 'https://github.com/adrhem/piggy-stash',
    featured: true,
    tags: ['Debian', 'OpenZFS', 'Docker Compose', 'WireGuard', 'Homelab'],
    summary: {
      en: 'Self-hosted home server on one low-power node behind CGNAT.',
      es: 'Servidor casero self-hosted en un solo nodo de bajo consumo detrás de CGNAT.',
    },
    paragraphs: {
      en: [
        'Reference implementation of a self-hosted home server running on a single low-power node behind CGNAT. Runs Vaultwarden, Immich, Jellyfin, Home Assistant and shared PostgreSQL via Docker Compose.',
        'Combines two remote access routes (Cloudflare Tunnel and WireGuard through a VPS), host hardening with AppArmor and CrowdSec and layered OpenZFS plus encrypted offsite backups.',
      ],
      es: [
        'Implementación de referencia de un servidor casero self-hosted sobre un solo nodo de bajo consumo detrás de CGNAT. Orquesta Vaultwarden, Immich, Jellyfin, Home Assistant y PostgreSQL compartido con Docker Compose.',
        'Combina dos rutas de acceso remoto (Cloudflare Tunnel y WireGuard vía un VPS), endurecimiento con AppArmor y CrowdSec y respaldos en capas con OpenZFS más copias cifradas fuera de sitio.',
      ],
    },
  },
  {
    id: 'salem',
    name: 'Salem',
    primaryUrl: 'https://adrhem.github.io/salem/',
    websiteUrl: 'https://adrhem.github.io/salem/',
    appStoreUrl: 'https://apps.apple.com/app/id6847888261',
    githubUrl: 'https://github.com/adrhem/salem',
    featured: true,
    tags: ['Swift', 'iOS / macOS', 'WebDAV', 'Subsonic', 'Navidrome'],
    summary: {
      en: 'A music player for iPhone, iPad and Mac built for self-hosted libraries.',
      es: 'Reproductor de música para iPhone, iPad y Mac diseñado para librerías self-hosted.',
    },
    paragraphs: {
      en: [
        'A music player for iPhone, iPad and Mac built for people with large, well-tagged libraries on a server they control. Plays FLAC, ALAC, AAC, MP3, WAV and AIFF with gapless playback, ReplayGain and per-playlist shuffle and repeat rules.',
        'Connects directly to any WebDAV or Subsonic server—including Navidrome—with no account, no analytics and nothing in between. Free and open source.',
      ],
      es: [
        'Un reproductor de música para iPhone, iPad y Mac hecho para quienes mantienen su propia librería bien etiquetada en un servidor propio. Reproduce FLAC, ALAC, AAC, MP3, WAV y AIFF con reproducción sin pausas, ReplayGain y reglas propias por playlist.',
        'Se conecta directo a cualquier servidor WebDAV o Subsonic —incluido Navidrome— sin cuentas, sin analíticas y sin intermediarios. Gratuito y de código abierto.',
      ],
    },
  },
  {
    id: 'capere',
    name: 'Capere',
    primaryUrl: 'https://github.com/adrhem/capere',
    appStoreUrl: 'https://apps.apple.com/app/capere/id6842638258',
    githubUrl: 'https://github.com/adrhem/capere',
    tags: ['Swift', 'SwiftUI', 'iOS', 'OCR'],
    summary: {
      en: 'A private, minimalist clipboard history for iOS with on-device OCR.',
      es: 'Historial de portapapeles minimalista y privado para iOS con OCR local.',
    },
    paragraphs: {
      en: [
        'A minimalist clipboard history for iOS. Save text and images from any app via the share sheet or paste directly, then copy them back with a single tap.',
        'Built exclusively with native frameworks, featuring on-device OCR for saved images, pinned items and automatic expiration—no network, no analytics and no account.',
      ],
      es: [
        'Un historial de portapapeles minimalista para iOS. Guarda texto e imágenes desde cualquier app con el menú compartir o pegando directo y vuelve a copiarlos con un solo toque.',
        'Construido únicamente con frameworks nativos, incluye OCR en el dispositivo para imágenes guardadas, elementos fijados y expiración automática; sin red, sin analíticas y sin cuentas.',
      ],
    },
  },
  {
    id: 'postgres',
    name: 'PostgreSQL + pgvector + VectorChord',
    primaryUrl: 'https://github.com/adrhem/postgres-pgvector-vectorchord',
    githubUrl: 'https://github.com/adrhem/postgres-pgvector-vectorchord',
    tags: ['PostgreSQL 19', 'Docker', 'pgvector', 'VectorChord', 'AMD64 / ARM64'],
    summary: {
      en: 'Multi-arch Docker image of PostgreSQL 19 with pgvector and VectorChord for Immich and homelabs.',
      es: 'Imagen Docker multiarquitectura de PostgreSQL 19 con pgvector y VectorChord para Immich y homelabs.',
    },
    paragraphs: {
      en: [
        'Personalized multi-architecture Docker image (AMD64 and ARM64) packaging PostgreSQL 19 with pgvector and VectorChord, tailored for Immich and self-hosted homelabs.',
        'Includes pinned versioned tags, automatic password generation on first start and a documented upgrade path from PostgreSQL 18.',
      ],
      es: [
        'Imagen Docker multiarquitectura (AMD64 y ARM64) que empaqueta PostgreSQL 19 con pgvector y VectorChord, pensada para Immich y homelabs self-hosted.',
        'Incluye etiquetas versionadas reproducibles, generación automática de contraseña en el primer arranque y guía documentada de migración desde PostgreSQL 18.',
      ],
    },
  },
];

export const FEATURED_PROJECTS = PROJECTS.filter((project) => project.featured);
