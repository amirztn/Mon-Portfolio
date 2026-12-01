/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** URL d'un service de formulaire (Formspree, Getform, API perso...). Optionnel. */
  readonly VITE_CONTACT_ENDPOINT?: string
  /** Clé d'accès Unsplash (https://unsplash.com/developers). Optionnelle. */
  readonly VITE_UNSPLASH_ACCESS_KEY?: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
