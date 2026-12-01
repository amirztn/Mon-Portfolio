/**
 * Toutes les données du portfolio sont centralisées ici.
 * Pour faire évoluer le site : ajoute un projet, une compétence ou une étape
 * de parcours dans ce fichier, l'interface se met à jour toute seule.
 */

export const profile = {
  name: 'Amir Zitouna',
  firstName: 'Amir',
  initials: 'AZ',
  title: 'Étudiant en Master Cloud & DevOps',
  badge: "Recherche d'alternance Cloud & DevOps",
  tagline: 'Je comprends les systèmes pour mieux les automatiser.',
  intro:
    "Étudiant en Master Cloud & DevOps à l'ETNA, curieux de comprendre comment fonctionnent les systèmes et de les automatiser, je souhaite contribuer à l'innovation et à la fiabilité des infrastructures informatiques.",
  location: 'Paris & Île-de-France',
  school: 'ETNA · 2026–2028',
  rhythm: "1 vendredi sur 3 à l'école + e-learning",
  email: 'zitoun_b@etna-alternance.net',
  phone: '+33 7 58 95 18 50',
  github: 'https://github.com/amirztn',
  githubUser: 'amirztn',
  linkedin: 'https://www.linkedin.com/in/zitounaamir/',
  cv: 'https://amir-zitouna.vercel.app/doc/CV_Amir_Zitouna.pdf',
  // Remplace par /images/photo.jpg en déposant ta photo dans public/images/
  photo: 'https://amir-zitouna.vercel.app/images/photo.jpg',
  bio: [
    "De nature curieuse, j'aime comprendre comment fonctionnent les systèmes et les automatiser : c'est pourquoi j'ai choisi le Master Cloud & DevOps à l'ETNA.",
    "Mon parcours en cybersécurité, informatique et réseaux m'a donné des bases solides en administration Linux, scripting Python et Bash, réseaux et développement web.",
    "Je recherche une alternance d'ingénieur Cloud & DevOps au sein d'une entreprise engagée dans l'innovation et la fiabilité de ses infrastructures.",
  ],
}

export interface SkillGroup {
  title: string
  icon: string
  items: string[]
}

export const skillGroups: SkillGroup[] = [
  {
    title: 'Langages & scripting',
    icon: '💻',
    items: ['Python', 'Bash', 'C++', 'PHP', 'JavaScript', 'TypeScript', 'SQL'],
  },
  {
    title: 'Systèmes & réseaux',
    icon: '🖧',
    items: ['Linux', 'Windows Server', 'SSH', 'TCP/IP', 'LAN/WAN', 'VPN', 'VirtualBox', 'VMware'],
  },
  {
    title: 'DevOps & automatisation',
    icon: '⚙️',
    items: ['Docker', 'Git', 'GitHub', 'GitLab', 'CI/CD', 'Déploiement Linux', 'Scripts'],
  },
  {
    title: 'Développement web',
    icon: '🌐',
    items: ['Vue.js', 'React', 'Next.js', 'TypeScript', 'Flask', 'API REST', 'HTML/CSS', 'Tailwind CSS'],
  },
  {
    title: 'Données & sécurité',
    icon: '🛡️',
    items: ['MySQL', 'MariaDB', 'MQTT', 'Chart.js', 'IAM', 'Pare-feu'],
  },
]

export interface SkillLevel {
  name: string
  level: number // 0 à 100, estimation personnelle
}

/** Niveaux estimés : à ajuster selon ton ressenti. */
export const skillLevels: SkillLevel[] = [
  { name: 'Linux', level: 80 },
  { name: 'Git / GitHub', level: 80 },
  { name: 'Python', level: 75 },
  { name: 'Réseaux (TCP/IP, VPN)', level: 75 },
  { name: 'TypeScript / React', level: 70 },
  { name: 'Bash', level: 70 },
  { name: 'SQL (MySQL, MariaDB)', level: 70 },
  { name: 'Vue.js', level: 65 },
  { name: 'Docker', level: 55 },
]

export interface TimelineItem {
  period: string
  title: string
  place: string
  type: 'formation' | 'experience'
  description?: string
}

export const timeline: TimelineItem[] = [
  {
    period: '2026 — 2028',
    title: 'Master Cloud & DevOps',
    place: 'ETNA · Ivry-sur-Seine (94)',
    type: 'formation',
    description: "En alternance : 1 vendredi sur 3 à l'école + e-learning, le reste en entreprise.",
  },
  {
    period: '2025 — 2026',
    title: 'Prépa ATS — Adaptation Technicien Supérieur',
    place: 'Lycée Paul Éluard · Saint-Denis (93)',
    type: 'formation',
  },
  {
    period: 'Juin — juil. 2025',
    title: 'Stage technicien réseaux, support IT & développement',
    place: 'Orange',
    type: 'experience',
    description:
      "Configuration d'équipements réseau, support technique, API REST connectées à MySQL, scripts Python/Bash et suivi des versions avec Git/GitHub.",
  },
  {
    period: '2023 — 2025',
    title: 'BTS Cybersécurité, Informatique et Réseaux (CIEL)',
    place: 'Lycée Simone de Beauvoir · Toulouse',
    type: 'formation',
  },
  {
    period: 'Mai — juil. 2024',
    title: 'Stage technicien informatique',
    place: 'Arc en Ciel Informatique · Toulouse',
    type: 'experience',
    description:
      "Déploiement de plus de 15 postes Windows, administration des comptes sous Windows Server, support et maintenance du parc, développement d'un site en PHP, HTML et CSS.",
  },
  {
    period: '2022 — 2023',
    title: 'Baccalauréat Sciences & Technologies (STI)',
    place: 'Lycée Ibn Charaf · Tunis',
    type: 'formation',
  },
]

export const languages = ['Arabe', 'Français', 'Anglais', 'Italien']
export const qualities = ['Rigueur', "Esprit d'analyse", 'Travail en équipe', 'Autonomie', 'Curiosité']
export const interests = ['Taekwondo', 'Voyages & découverte culturelle', 'Histoire (civilisations anciennes & Moyen Âge)']

export type ProjectCategory = 'Frontend' | 'Fullstack' | 'DevOps' | 'Autre'

export interface Project {
  id: string
  title: string
  category: ProjectCategory
  description: string
  longDescription: string
  features: string[]
  stack: string[]
  /** Classes Tailwind du dégradé utilisé quand il n'y a pas d'image */
  accent: string
  /** Capture d'écran ou logo (chemin dans /public ou URL) */
  image?: string
  demoUrl?: string
  repoUrl?: string
}

export const projects: Project[] = [
  {
    id: 'blog-manager',
    title: 'Blog-Manager',
    category: 'Frontend',
    description:
      'Application React + TypeScript pour gérer des articles, avec sauvegarde automatique dans le localStorage.',
    longDescription:
      'Application web frontend en React et TypeScript pour gérer des articles. Le code est organisé en composants réutilisables et les données sont sauvegardées automatiquement dans le navigateur, sans backend.',
    features: [
      'CRUD complet : création, modification via modale, suppression',
      'Recherche et tri dynamiques',
      'Persistance des données dans le localStorage',
      'Qualité du code assurée par ESLint et Prettier',
    ],
    stack: ['React', 'TypeScript', 'localStorage', 'ESLint', 'Prettier'],
    accent: 'from-sky-500 to-indigo-600',
    image: 'https://amir-zitouna.vercel.app/images/Blog-Manager.png',
    demoUrl: 'https://blog-manager-alpha.vercel.app/',
  },
  {
    id: 'to-do-manager',
    title: 'To-Do-Manager',
    category: 'Frontend',
    description:
      'Gestionnaire de tâches en Vue 3 et TypeScript avec composants typés et état réactif.',
    longDescription:
      'Application de gestion de tâches développée avec Vue 3 et TypeScript. Elle met en pratique les composants typés, la réactivité et la validation de formulaires.',
    features: [
      "Création, suppression et suivi de l'état des tâches",
      'Composants typés et état réactif',
      'Validation des formulaires',
      'Persistance dans le localStorage, ESLint et Prettier',
    ],
    stack: ['Vue 3', 'TypeScript', 'localStorage', 'ESLint', 'Prettier'],
    accent: 'from-emerald-500 to-teal-600',
    repoUrl: 'https://github.com/amirztn/To-Do-Manager',
  },
  {
    id: 'contact-crm',
    title: 'Contact CRM',
    category: 'Frontend',
    description:
      'Mini-CRM Angular en TypeScript strict pour gérer contacts et catégories, sans API externe.',
    longDescription:
      "Application web de gestion de contacts avec Angular et TypeScript strict, sans API externe. Le code est structuré en services, pipes et guards.",
    features: [
      'CRUD des contacts et catégories, favoris',
      'Recherche, filtres et tris',
      'Formulaires réactifs validés',
      'Sauvegarde dans le localStorage, ESLint et Prettier',
    ],
    stack: ['Angular', 'TypeScript', 'Reactive Forms', 'ESLint', 'Prettier'],
    accent: 'from-rose-500 to-orange-500',
    repoUrl: 'https://github.com/amirztn/Contact-CRM',
  },
  {
    id: 'docker',
    title: 'Docker',
    category: 'DevOps',
    description:
      'Projet de formation sur Docker pour containeriser des applications.',
    longDescription:
      "Projet de formation sur Docker : containerisation d'applications avec des fichiers Dockerfile et docker-compose.yml.",
    features: [
      'Containerisation d applications',
      'Gestion des images et conteneurs',
      'Orchestration avec docker-compose',
    ],
    stack: ['Docker', 'docker-compose'],
    accent: 'from-cyan-500 to-blue-500',
    repoUrl: 'https://github.com/amirztn/containeriser-docker',
  }
]
     
