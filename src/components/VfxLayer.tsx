import { battleAudio } from '../audio/player'
import { useLayoutEffect, useState, type CSSProperties } from 'react'
import type { BattleEvent, GameState } from '../engine/types'
import { PixelStrip, Sprite } from './PixelStrip'
import type { BossCue } from './bossCue'
import { BossEffects, BossHit, replacesGraphic } from './BossEffects'
import { Art } from './Art'

// A replay never applies game damage. It only exposes successive snapshots from the pure engine.
export function sequence(events: BattleEvent[]) {
  let multi = 0
  let penetration = 0
  const siphoning = events.some((e) => e.fx === 'drain' && e.kind === 'damage')
  const cleansing = events.some((e) => e.fx === 'purify')
  function impactTime(e: BattleEvent, index: number) {
    switch (e.fx) {
      case 'multi_attack':
        return 150 + 160 * multi++
      case 'ultimate':
        return 406
      case 'heavy_attack':
        return 390
      case 'pierce':
        return 330 + 180 * penetration++
      case 'drain':
        return 270
      case 'block':
        if (siphoning) return 570
        break
      case 'guard':
        return cleansing ? 540 : 80
      case 'purify':
        return 270
      case 'heal':
        return cleansing ? 780 : 340
    }
    return e.kind === 'damage' ? 175 : 110 + index * 70
  }
  return events.map((event, index) => ({ event, delay: impactTime(event, index), index }))
}

export function useVitals(s: GameState, target: BattleEvent['target']) {
  const [step, setStep] = useState({ version: -1, count: 0 })
  const clips = sequence(s.events).filter(
    (c) => c.event.target === target && ['damage', 'shield', 'heal'].includes(c.event.kind),
  )
  const reduced =
    typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const currentCount = reduced ? clips.length : step.version === s.eventId ? step.count : 0
  useLayoutEffect(() => {
    if (!clips.length || reduced) return
    let last = 0
    const ids = clips.map(({ delay }, i) => {
      last = Math.max(last, delay)
      return window.setTimeout(() => setStep({ version: s.eventId, count: i + 1 }), last)
    })
    return () => ids.forEach((id) => window.clearTimeout(id))
  }, [s.eventId, reduced])
  const next = clips[currentCount]?.event
  return {
    hp: next?.hpBefore ?? (target === 'player' ? s.hp : s.enemyHp),
    shield: next?.shieldBefore ?? (target === 'player' ? s.shield : s.enemyShield),
  }
}
const css = (vars: Record<string, string | number>) => vars as CSSProperties
const list = (n: number) => Array.from({ length: n }, (_, i) => i)

function Runes({ spikes = false }: { spikes?: boolean }) {
  return (
    <svg className="runes" viewBox="0 0 220 220" fill="none" stroke="currentColor">
      <circle cx="110" cy="110" r="86" strokeWidth="2" />
      <circle cx="110" cy="110" r="70" strokeDasharray="19 7 3 7" strokeWidth="3" />
      {list(16).map((i) => (
        <g key={i} transform={`rotate(${i * 22.5} 110 110)`}>
          {spikes ? (
            <>
              <path d="M98 34 110 1 123 34 112 41Z" fill="#71401c" stroke="#27120a" strokeWidth="3" />
              <path d="M101 31 110 6 109 36Z" fill="#e4b05a" stroke="none" />
            </>
          ) : (
            <path
              d={i % 2 ? 'M102 19 110 4 117 19 110 15 106 20' : 'M105 5 114 12 105 19 M113 2V22'}
              strokeWidth="2"
            />
          )}
        </g>
      ))}
    </svg>
  )
}

function Guard() {
  return (
    <div className="wave">
      <Runes />
      <svg viewBox="0 0 220 220" className="sigil-shield">
        <path
          d="M110 19Q143 45 190 43C185 111 172 160 110 192C50 160 31 101 30 43Q81 42 110 19Z"
          fill="#80cee633"
          stroke="#9edcea"
          strokeWidth="5"
        />
        <path
          d="M110 28 181 50Q173 147 110 182Q48 143 40 50Z"
          fill="none"
          stroke="#c29952"
          strokeWidth="5"
        />
        <path d="M110 45 123 86 157 105 123 115 110 165 96 113 64 105 97 87Z" fill="#d9f5ec" />
      </svg>
    </div>
  )
}
function Cleanup() {
  return (
    <div className="whirl">
      <Runes />
      <Art id="skull" size={54} />
      {list(14).map((i) => (
        <i key={i} style={css({ '--drift': i * 27 + 'deg', '--offset': (i % 5) * 30 + 'ms' })}>
          ✦
        </i>
      ))}
    </div>
  )
}

// Keep impacts on the same clock as useVitals. Lead-in frames run before contact.
function Graphic({ event: e, index, delay }: ReturnType<typeof sequence>[number]) {
  switch (e.fx) {
    case 'slash':
      return (
        <>
          <Sprite
            name="slash"
            anchor={[67, 50]}
            span={1.72}
            turn={-22}
            delay={delay - 45}
            duration={530}
          />
          <Sprite name="spark" anchor={[44, 44]} span={1.1} delay={delay} duration={380} />
        </>
      )
    case 'critical':
      return (
        <>
          <Sprite name="cross" anchor={[50, 55]} span={2.15} delay={delay - 140} duration={640} />
          <Sprite name="crit" anchor={[84, 80]} span={1.7} delay={delay} duration={560} />
        </>
      )
    case 'pierce':
      return (
        <>
          <div className="burst">
            <div className="shatter">
              <Art id="shield" />
              <Art id="shield" />
            </div>
          </div>
          <div className="ice-shot">
            <Sprite name="lance" anchor={[140, 32]} span={2.15} delay={delay - 180} duration={360} />
          </div>
          <Sprite name="parry" anchor={[100, 66]} span={1.3} delay={delay} duration={480} />
        </>
      )
    case 'guard':
      return (
        <>
          <div className="burst">
            <Guard />
          </div>
          <Sprite
            name="shield"
            anchor={[32, 41]}
            at={[0.74, 0.55]}
            span={1.75}
            delay={delay}
            duration={670}
          />
        </>
      )
    case 'purify':
      return (
        <>
          <div className="burst">
            <Cleanup />
          </div>
          <Sprite name="feather" anchor={[80, 60]} span={1.45} delay={delay + 140} duration={700} />
        </>
      )
    case 'heavy_attack':
    case 'ultimate':
      return (
        <>
          {e.fx === 'ultimate' ? (
            <Sprite
              name="bolt"
              anchor={[106, 228]}
              at={[0.5, 0.92]}
              span={1.6}
              delay={delay - 60}
              duration={630}
            />
          ) : (
            <Sprite name="crit" anchor={[84, 80]} span={1.64} turn={70} delay={delay} duration={480} />
          )}
          <Sprite
            name="slam"
            anchor={[130, 126]}
            at={[0.5, 0.91]}
            span={1.65}
            delay={delay}
            duration={810}
          />
        </>
      )
    case 'attack':
    case 'multi_attack':
      return (
        <Sprite
          name="claw"
          anchor={[45, 47]}
          at={[index % 2 ? 0.6 : 0.46, 0.49]}
          span={1.76}
          turn={index % 2 ? -38 : 27}
          mirror={index % 2 === 1}
          delay={delay - 48}
          duration={e.fx === 'attack' ? 440 : 265}
        />
      )
    case 'thorns':
      return (
        <Sprite
          name="thorn"
          anchor={[107, 78]}
          at={[0.5, 0.92]}
          span={1.45}
          mirror={e.target === 'player'}
          delay={delay}
          duration={740}
        />
      )
    case 'block':
      return (
        <>
          <div className="burst">
            <div className="stone-shield">
              <Art id="shield" size={142} />
            </div>
          </div>
          <Sprite name="parry" anchor={[100, 66]} span={1.4} delay={delay + 135} duration={490} />
        </>
      )
    case 'debuff':
      return <Sprite name="hex" anchor={[68, 55]} span={1.35} delay={delay} duration={940} />
    case 'curse':
      return <Sprite name="curse" anchor={[46, 43]} span={1.16} delay={delay} duration={820} />
    case 'heal':
      return (
        <Sprite
          name="heal"
          anchor={[118, 104]}
          at={[0.5, 0.87]}
          span={1.36}
          delay={delay - 100}
          duration={790}
        />
      )
    default:
      return null
  }
}

function NumberPop({ event: e }: { event: BattleEvent }) {
  const delta = e.hpAfter - e.hpBefore
  const text =
    e.kind === 'damage'
      ? delta
        ? '−' + Math.abs(delta)
        : ''
      : e.kind === 'shield'
        ? '护盾 +' + e.amount
        : e.kind === 'heal'
          ? '+' + e.amount
          : e.label
  return (
    <div className={'impact-num num ' + e.kind}>
      {e.fx === 'critical' && <em>{e.label}</em>}
      {e.fx === 'pierce' && <em>穿甲</em>}
      {text}
      {e.blocked > 0 && <small>格挡 {e.blocked}</small>}
    </div>
  )
}

interface VfxProps {
  events: BattleEvent[]
  charge?: boolean
  thorns?: boolean
  speed?: number
  boss?: BossCue
}

export function VfxLayer({ events: fx, charge = false, thorns = false, boss, speed = 1 }: VfxProps) {
  const kind = boss?.kind,
    id = boss?.id
  useLayoutEffect(() => {
    let cancel: (() => void) | undefined
    const handle = window.setTimeout(() => {
      cancel = battleAudio(sequence(fx), boss, speed)
    }, 0)
    return () => {
      window.clearTimeout(handle)
      cancel?.()
    }
  }, [fx, kind, id, speed])
  return (
    <div className="vfx" aria-hidden="true">
      {boss && <BossEffects cue={boss} />}
      {charge && boss?.kind !== 'death' && (
        <div className="point enemy charge-circle">
          <Sprite name="charge" anchor={[59, 58]} at={[0.5, 0.59]} span={1.25} duration={1600} loop />
          <Runes />
        </div>
      )}
      {thorns && (
        <div className="point enemy thorns-circle">
          <Runes spikes />
        </div>
      )}
      {fx.some((e) => e.fx === 'heavy_attack') && <div className="point enemy heavy-warning" />}
      {fx.some((e) => e.fx === 'drain' && e.target === 'player') && (
        <div className="siphon">
          <PixelStrip name="drain" duration={850} />
        </div>
      )}
      {fx.some((e) => e.kind === 'debuff' && e.fx !== 'drain' && e.label !== '已过期') && (
        <div className="flying-chain">
          {list(13).map((i) => (
            <i key={i} />
          ))}
        </div>
      )}
      {fx.some((e) => e.fx === 'purify') && (
        <div className="soul-return">
          {list(12).map((i) => (
            <span key={i} style={{ animationDelay: 360 + i * 27 + 'ms' }}>
              ✦
            </span>
          ))}
        </div>
      )}
      {sequence(fx).map(({ event, delay, index }) => {
        if (event.fx === 'phase') return null
        const prev = fx.slice(0, index).filter((e) => e.target === event.target).length
        return (
          <div
            key={index}
            className={
              'point strike ' +
              event.target +
              ' ' +
              event.fx +
              (event.fx === 'curse' && event.kind === 'debuff' && event.label === '知识盲区'
                ? ' added-curse'
                : '')
            }
            style={css({
              '--delay': delay + 'ms',
              '--pop-x': (prev % 2 ? -16 : 13) + '%',
              '--pop-y': (prev % 3) * 19 + '%',
            })}
          >
            {boss && replacesGraphic(boss, event) ? (
              <BossHit
                id={boss.id}
                i={fx.slice(0, index).filter((e) => e.fx === event.fx).length}
                delay={delay}
              />
            ) : (
              <Graphic event={event} index={index} delay={delay} />
            )}
            {event.blocked > 0 && (
              <Sprite name="parry" anchor={[100, 66]} span={1.48} delay={delay} duration={410} />
            )}
            <NumberPop event={event} />
          </div>
        )
      })}
    </div>
  )
}
