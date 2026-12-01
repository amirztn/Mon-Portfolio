import { useState } from 'react'
import type { Project } from '../data/profile'

interface ProjectCoverProps {
  project: Project
  className?: string
}

/** Affiche l'image du projet, ou un dégradé avec son nom si l'image manque. */
export default function ProjectCover({ project, className = '' }: ProjectCoverProps) {
  const [failed, setFailed] = useState(false)
  const showImage = Boolean(project.image) && !failed

  return (
    <div className={`relative overflow-hidden bg-gradient-to-br ${project.accent} ${className}`}>
      {showImage ? (
        <img
          src={project.image}
          alt={`Aperçu du projet ${project.title}`}
          loading="lazy"
          onError={() => setFailed(true)}
          className="h-full w-full object-contain p-6"
        />
      ) : (
        <div
          role="img"
          aria-label={`Illustration du projet ${project.title}`}
          className="flex h-full w-full items-center justify-center p-4"
        >
          <span className="text-center text-2xl font-extrabold tracking-tight text-white/90 drop-shadow sm:text-3xl">
            {project.title}
          </span>
        </div>
      )}
    </div>
  )
}
