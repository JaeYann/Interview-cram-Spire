import type { CSSProperties } from 'react'
import { Sprite } from './PixelStrip'
import type { BossId } from '../data/bossPhases'
import { bossPhases } from '../data/bossPhases'
import { deathStart, deathDuration, signature, type BossCue } from './bossCue'
import type { BattleEvent } from '../engine/types'
import '../boss.css'
import { InterviewHit, InterviewPhase, InterviewEnding, MintShot } from './InterviewFx'

const feet: [number, number] = [0.5, 0.92]

function Chain({ side }: { side: number }) {
  return (
    <svg
      viewBox="0 0 310 86"
      className={'molten-chain ' + (side < 0 ? 'lower' : 'upper')}
      fill="none"
      strokeLinecap="round"
    >
      {Array.from({ length: 12 }, (_, i) => (
        <g
          key={i}
          transform={`translate(${i * 23 + 10} ${40 + Math.cos(i * 0.5) * 9}) rotate(${-Math.sin(i * 0.5) * 12}) scale(1 ${i % 2 ? 0.46 : 1})`}
        >
          <path
            d="M-10 -9 H7 Q19 -8 17 1 Q17 11 6 10H-10Q-21 9 -20 0T-10 -9Z"
            stroke="#220e0b"
            strokeWidth="10"
          />
          <path
            d="M-10 -9 H7 Q19 -8 17 1 Q17 11 6 10H-10Q-21 9 -20 0T-10 -9Z"
            stroke="#ab4123"
            strokeWidth="6"
          />
          <path d="M-17 -4 L-10 -10 H8 L14 -6 M0 8 H10" stroke="#ffd076" strokeWidth="3" />
        </g>
      ))}
      <path
        d="M260 31L263 4L277 17L300 10L293 36L305 50L284 54L276 73L267 49L243 38Z"
        fill="#7b2316"
        stroke="#240d08"
        strokeWidth="4"
      />
      <path d="M264 17L275 30L289 20L280 43L273 50Z" fill="#ffb02d" />
    </svg>
  )
}

function ClockFace({ backwards = false }: { backwards?: boolean }) {
  return (
    <svg
      viewBox="0 0 220 220"
      className={'boss-clock ' + (backwards ? 'backward' : '')}
      fill="none"
      stroke="#e3bc73"
    >
      <circle cx="110" cy="110" r="98" stroke="#351710" strokeWidth="8" />
      <circle cx="110" cy="110" r="98" strokeWidth="3" />
      <circle cx="110" cy="110" r="89" strokeDasharray="1 6" strokeWidth="5" />
      {Array.from({ length: 12 }, (_, i) => (
        <path
          key={i}
          transform={`rotate(${30 * i} 110 110)`}
          d={i % 3 ? 'M110 17L114 26L110 33L106 26Z' : 'M110 6L118 19L110 40L102 19Z'}
          fill={i % 3 ? '#c18b38' : '#fff2ac'}
          stroke="#381907"
          strokeWidth="2"
        />
      ))}
      {backwards && (
        <g className="reverse-hand" fill="#f2c670" stroke="#482515" strokeWidth="3">
          <path d="M110 17L118 37L113 34L115 135L110 143L105 135L107 34L102 37Z" />
          <path d="M111 110L55 82L41 82L49 94L109 117Z" />
          <circle cx="110" cy="110" r="7" />
        </g>
      )}
    </svg>
  )
}
function Spear({ i, delay }: { i: number; delay: number }) {
  return (
    <svg
      viewBox="0 0 260 54"
      className="order-spear"
      style={
        {
          '--flight': delay - 123 + 'ms',
          '--tilt': [22, -13, 5][i] + 'deg',
          '--lane': [32, 57, 44][i] + '%',
        } as CSSProperties
      }
    >
      <path
        d="M0 27L56 8L47 20L166 19L252 27L159 34L47 33L57 46Z"
        fill="#462037"
        stroke="#1e101a"
        strokeWidth="4"
      />
      <path d="M0 27L56 8L32 26L235 26L55 30L56 45Z" fill="#da9759" />
      <path d="M0 27L46 14L25 26L211 24L41 28Z" fill="#ffebbb" />
      <path
        d="M57 9L78 21L70 26L80 31L57 45L62 29L52 26L62 23Z"
        fill="#ac6e4a"
        stroke="#321624"
        strokeWidth="2"
      />
      <path d="M82 15L177 8L98 19ZM87 35L232 48L126 38Z" fill="#9b6084" />
    </svg>
  )
}

// One projectile per actual blow, including shortened chains on lethal hits.
export function BossHit({ id, i, delay }: { id: BossId; i: number; delay: number }) {
  switch (id) {
    case 'examiner':
    case 'architect':
    case 'hr':
      return <InterviewHit id={id} i={i} delay={delay} />
    case 'redisson':
      return (
        <>
          <Chain side={1} />
          <Chain side={-1} />
          <Sprite
            name="inferno"
            anchor={[68, 218]}
            at={feet}
            span={1.02}
            delay={delay - 219}
            duration={990}
          />
          <Sprite name="slam" anchor={[130, 126]} at={feet} span={1.62} delay={delay} duration={715} />
        </>
      )
    case 'innodb':
      return (
        <>
          <Sprite
            name="fangs"
            anchor={[109, 96]}
            at={[i ? 0.39 : 0.63, 0.92]}
            mirror={i === 0}
            span={1.64}
            delay={delay - 85}
            duration={695}
          />
          <Sprite
            name="spark"
            anchor={[44, 44]}
            at={[i ? 0.4 : 0.64, i ? 0.43 : 0.61]}
            turn={i ? 118 : 55}
            span={1.15}
            delay={delay}
            duration={360}
          />
        </>
      )
    case 'fullgc':
      return (
        <>
          <ClockFace />
          <Sprite name="clock" anchor={[73, 68]} span={1.88} delay={0} duration={620} />
          <Sprite
            name="bolt"
            anchor={[106, 228]}
            at={feet}
            span={1.75}
            delay={delay - 59}
            duration={714}
          />
          <Sprite name="rewind" anchor={[100, 83]} span={1.55} delay={delay - 42} duration={610} />
        </>
      )
    case 'aqs':
      return (
        <>
          <Spear i={i} delay={delay} />
          <Sprite
            name="sweep"
            anchor={[100, 52]}
            span={1.53}
            mirror={i !== 1}
            at={[0.52, [0.3, 0.56, 0.45][i]]}
            turn={[22, -13, 5][i]}
            delay={delay - 39}
            duration={420}
          />
          <Sprite name="spark" anchor={[44, 44]} span={0.84} turn={i * 72} delay={delay} duration={315} />
        </>
      )
  }
}

function Phase({ id }: { id: BossId }) {
  switch (id) {
    case 'examiner':
    case 'architect':
    case 'hr':
      return <InterviewPhase id={id} />
    case 'redisson':
      return (
        <>
          <Sprite name="molten" anchor={[100, 84]} at={feet} span={1.52} duration={1140} delay={310} />
          <Sprite
            name="inferno"
            anchor={[68, 218]}
            at={[0.33, 0.72]}
            span={0.62}
            duration={815}
            delay={389}
          />
        </>
      )
    case 'innodb':
      return (
        <>
          <Sprite name="rime" anchor={[110, 150]} at={feet} span={1.52} duration={1060} delay={330} />
          <Sprite
            name="parry"
            anchor={[100, 66]}
            at={[0.54, 0.23]}
            span={1.18}
            delay={586}
            duration={450}
          />
          <Sprite
            name="parry"
            anchor={[100, 66]}
            at={[0.29, 0.55]}
            span={1.18}
            delay={720}
            duration={450}
          />
        </>
      )
    case 'fullgc':
      return (
        <>
          <ClockFace backwards />
          <Sprite
            name="rewind"
            anchor={[100, 83]}
            at={[0.48, 0.62]}
            span={1.85}
            duration={915}
            delay={523}
          />
        </>
      )
    case 'aqs':
      return (
        <>
          <Sprite name="phalanx" anchor={[96, 106]} at={feet} span={1.65} delay={298} duration={1135} />
          {[0, 1, 2].map((i) => (
            <Sprite
              key={i}
              name="sweep"
              anchor={[100, 52]}
              span={1.37}
              at={[0.5, 0.7 - i * 0.21]}
              mirror={!!(i % 2)}
              turn={-9}
              duration={433}
              delay={550 + i * 126}
            />
          ))}
        </>
      )
  }
}
const remains = {
  examiner: { name: 'verdict', base: 'verdictBase', anchor: [48, 100], width: 96 },
  architect: { name: 'starfall', base: 'starfallBase', anchor: [82, 84], width: 164 },
  hr: { name: 'settle', base: 'settleBase', anchor: [80, 78], width: 160 },
  redisson: { name: 'pyre', anchor: [48, 100], width: 96 },
  innodb: { name: 'fracture', anchor: [82, 84], width: 164 },
  fullgc: { name: 'sand', anchor: [48, 86], width: 176 },
  aqs: { name: 'unbound', anchor: [48, 126], width: 96 },
} as const

function Death({ id, enraged }: BossCue) {
  const ending = remains[id]
  const { anchor, width } = ending
  const name = !enraged && 'base' in ending ? ending.base : ending.name
  return (
    <div
      className="fallen-boss"
      style={
        { '--fall-duration': deathDuration + 'ms', '--fall-start': deathStart + 'ms' } as CSSProperties
      }
    >
      <Sprite
        name={name}
        anchor={[...anchor]}
        at={feet}
        span={width / 64}
        duration={deathDuration}
        delay={deathStart}
      />
      {(id === 'examiner' || id === 'architect' || id === 'hr') && <InterviewEnding id={id} />}
      {id === 'fullgc' && (
        <Sprite
          name="clock"
          anchor={[73, 68]}
          at={[0.47, 0.69]}
          span={1.15}
          delay={deathStart - 100}
          duration={930}
        />
      )}
    </div>
  )
}

export function BossEffects({ cue }: { cue: BossCue }) {
  const { id, kind } = cue
  if (id === 'hr' && kind === 'skill') return <MintShot />
  if (kind === 'idle' || kind === 'skill') return null
  return (
    <div className={'point enemy boss-effects ' + kind} data-boss={id}>
      {kind === 'phase' ? (
        <>
          <Phase id={id} />
          <strong className="phase-call">{bossPhases[id].name}</strong>
        </>
      ) : (
        <Death {...cue} />
      )}
    </div>
  )
}

export function replacesGraphic(cue: BossCue | undefined, e: BattleEvent) {
  return (
    cue?.kind === 'skill' && e.kind === 'damage' && e.target === 'player' && e.fx === signature[cue.id]
  )
}
