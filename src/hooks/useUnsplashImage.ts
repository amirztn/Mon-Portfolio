import { useEffect, useState } from 'react'

export interface UnsplashImage {
  url: string
  author: string
  authorUrl: string
}

const KEY = import.meta.env.VITE_UNSPLASH_ACCESS_KEY
const CACHE_KEY = 'portfolio-unsplash'

interface UnsplashResponse {
  urls: { regular: string }
  user: { name: string; links: { html: string } }
}

/**
 * Récupère une image aléatoire Unsplash (si une clé est configurée).
 * Résultat mis en cache dans sessionStorage pour ne pas consommer le quota.
 * Sans clé ou en cas d'erreur, renvoie `null` : le site garde son dégradé.
 */
export function useUnsplashImage(query: string): UnsplashImage | null {
  const [image, setImage] = useState<UnsplashImage | null>(null)

  useEffect(() => {
    if (!KEY) return

    try {
      const cached = sessionStorage.getItem(CACHE_KEY)
      if (cached) {
        setImage(JSON.parse(cached) as UnsplashImage)
        return
      }
    } catch {
      // cache indisponible : on continue avec l'appel réseau
    }

    const controller = new AbortController()
    const url = `https://api.unsplash.com/photos/random?query=${encodeURIComponent(query)}&orientation=landscape&client_id=${KEY}`

    fetch(url, { signal: controller.signal })
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`)
        return res.json() as Promise<UnsplashResponse>
      })
      .then((data) => {
        const result: UnsplashImage = {
          url: data.urls.regular,
          author: data.user.name,
          authorUrl: data.user.links.html,
        }
        setImage(result)
        try {
          sessionStorage.setItem(CACHE_KEY, JSON.stringify(result))
        } catch {
          // ignoré
        }
      })
      .catch(() => {
        // erreur réseau ou quota dépassé : on garde le fond par défaut
      })

    return () => controller.abort()
  }, [query])

  return image
}
