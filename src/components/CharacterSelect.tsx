import type { Gender } from '../engine/types'
import { Hero } from './Hero'

export function CharacterSelect({
  gender,
  choose,
}: {
  gender: Gender
  choose: (gender: Gender) => void
}) {
  return (
    <div className="applicants" role="group" aria-label="选择求职者">
      {(['male', 'female'] as const).map((id) => {
        const name = id === 'male' ? '男求职者' : '女求职者'
        return (
          <button
            key={id}
            type="button"
            aria-label={name}
            aria-pressed={id === gender}
            onClick={() => choose(id)}
          >
            <Hero gender={id} />
            <span className="hero-title">
              {name}
              {id === gender && (
                <svg className="hero-seal" viewBox="0 0 40 40" aria-hidden="true">
                  <path
                    fill="#761f19"
                    stroke="#36160c"
                    strokeWidth="2.7"
                    d="M4 9L14 5L19 2L32 5L37 17L35 28L30 36L20 38L10 35L3 31L5 25L1 18Z"
                  />
                  <circle cx="20" cy="20" r="13.5" fill="#a73d26" stroke="#db8d4d" strokeWidth="1.6" />
                  <path fill="#ffe19c" d="M9 19L18 23L31 10L18 30Z" />
                </svg>
              )}
            </span>
          </button>
        )
      })}
    </div>
  )
}
