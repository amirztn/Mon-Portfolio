import { useState } from 'react'
import { profile } from '../data/profile'

/** Photo de profil, avec avatar à initiales si l'image ne charge pas. */
export default function ProfilePhoto({ className = '' }: { className?: string }) {
  const [failed, setFailed] = useState(false)

  return (
    <div
      className={`relative overflow-hidden rounded-3xl bg-gradient-to-br from-brand-500 to-cyan-400 shadow-xl ${className}`}
    >
      {failed ? (
        <div className="grid h-full w-full place-items-center text-6xl font-extrabold text-white/90">
          {profile.initials}
        </div>
      ) : (
        <img
          src={profile.photo}
          alt={`Portrait de ${profile.name}`}
          onError={() => setFailed(true)}
          className="h-full w-full object-cover"
        />
      )}
    </div>
  )
}
