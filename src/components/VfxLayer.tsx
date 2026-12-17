import { useLayoutEffect, useState, type CSSProperties } from 'react'
import type { BattleEvent, GameState } from '../engine/types'
import { getIntent } from '../engine/intents'
import { Art } from './Art'

// A replay never applies game damage. It only exposes successive snapshots from the pure engine.
export function sequence(events: BattleEvent[]) {
  let multi = 0
  let penetration = 0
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

function Sparks({ count = 15, ice = false }: { count?: number; ice?: boolean }) {
  return (
    <div className={'sparks ' + (ice ? 'ice' : '')}>
      {list(count).map((i) => {
        const a = i * 2.4,
          r = 42 + ((i * 41) % 64)
        return (
          <i
            key={i}
            style={css({
              '--x': Math.cos(a) * r + '%',
              '--y': Math.sin(a) * r + '%',
              '--spin': i * 137 + 'deg',
              '--size': 2 + (i % 6) + '%',
            })}
          />
        )
      })}
    </div>
  )
}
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

function Slash({ critical }: { critical: boolean }) {
  return (
    <>
      {list(critical ? 2 : 1).map((i) => (
        <svg key={i} className={'arc-cut ' + (i ? 'cross' : '')} viewBox="0 0 280 240">
          <path
            d="M11 220 Q189 165 265 6 Q217 173 11 220L78 181Z"
            fill={critical ? '#b22217' : '#ad6c25'}
            stroke="#301605"
            strokeWidth="3"
          />
          <path
            d="M6 218Q197 117 263 10Q216 131 95 192L112 178Z"
            fill={critical ? '#ffad29' : '#ffe398'}
          />
          <path d="M21 211Q186 133 259 18Q183 147 21 211" fill="#fffdeb" />
          <path
            d="M63 162Q161 106 207 45L180 85 203 67Q135 135 63 162M130 188 200 138 180 158 211 141Z"
            fill="#ffe09c"
          />
        </svg>
      ))}
      <Sparks count={critical ? 27 : 9} />
    </>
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
function Heavy() {
  return (
    <>
      <div className="blast-ring" />
      <svg className="smash" viewBox="0 0 320 220">
        <path
          fill="#ad3320"
          d="M0 203 80 187 27 101 131 171 142 51 176 136 232 10 210 160 287 112 257 178 318 205Z"
        />
        <path
          fill="#ffbe58"
          d="M26 204 109 191 73 155 149 189 156 112 181 183 249 154 225 187 291 203Z"
        />
      </svg>
      <Sparks count={19} />
    </>
  )
}
function Claws({ i }: { i: number }) {
  return (
    <svg className="claws" viewBox="0 0 240 200" style={{ rotate: i % 2 ? '63deg' : '-12deg' }}>
      {list(3).map((i) => (
        <path
          key={i}
          transform={`translate(${i * 23} ${i * 10})`}
          d="M17 175 75 92 68 107 170 0 106 94 102 83Z"
          fill="#ffd1a5"
          stroke="#ad2c16"
          strokeWidth="5"
        />
      ))}
    </svg>
  )
}
function Bolt() {
  return (
    <svg className="thunder" viewBox="0 0 300 530" preserveAspectRatio="none">
      <path
        d="M176 0 72 218 149 201 91 330 151 310 103 520 216 269 152 285 212 139 152 161 209 0Z"
        fill="#fffde1"
        stroke="#ddae68"
        strokeWidth="6"
      />
      <path
        d="M143 136 213 90 203 147 272 191M107 200 31 309 54 295 22 412"
        fill="none"
        stroke="#fffbd1"
        strokeWidth="6"
      />
    </svg>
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

function Graphic({ event: e, index }: { event: BattleEvent; index: number }) {
  switch (e.fx) {
    case 'slash':
    case 'critical':
      return <Slash critical={e.fx === 'critical'} />
    case 'pierce':
      return (
        <>
          <div className="shatter">
            <Art id="shield" />
            <Art id="shield" />
          </div>
          <svg className="lance" viewBox="0 0 400 80">
            <path
              d="M0 42 315 26 295 5 397 39 293 74 317 51Z"
              fill="#90c5d8"
              stroke="#315d81"
              strokeWidth="4"
            />
            <path d="M7 41 390 38 272 44 322 41Z" fill="white" />
          </svg>
          <Sparks ice />
        </>
      )
    case 'guard':
      return <Guard />
    case 'purify':
      return <Cleanup />
    case 'heavy_attack':
      return <Heavy />
    case 'multi_attack':
      return <Claws i={index} />
    case 'ultimate':
      return (
        <>
          <Bolt />
          <Heavy />
        </>
      )
    case 'attack':
      return <Claws i={index} />
    case 'thorns':
      return (
        <>
          <Runes spikes />
          <Sparks count={8} />
        </>
      )
    case 'block':
      return (
        <div className="stone-shield">
          <Art id="shield" size={142} />
        </div>
      )
    case 'debuff':
    case 'curse':
      return (
        <div className="miasma">
          {list(9).map((i) => (
            <i key={i} style={css({ '--drift': i * 40 + 'deg' })} />
          ))}
        </div>
      )
    case 'drain':
      return <div className="blood-drop">♦</div>
    case 'heal':
      return <Sparks count={8} />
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

export function VfxLayer({ s }: { s: GameState }) {
  const intent = getIntent(s)
  const fx = s.events
  const charge = intent.kind === 'charge' && s.phase === 'combat'
  return (
    <div className="vfx" aria-hidden="true">
      {charge && (
        <div className="point enemy charge-circle">
          <Runes />
        </div>
      )}
      {!!s.thorns && (
        <div className="point enemy thorns-circle">
          <Runes spikes />
        </div>
      )}
      {fx.some((e) => e.fx === 'heavy_attack') && <div className="point enemy heavy-warning" />}
      {fx.some((e) => e.fx === 'drain' && e.target === 'player') && (
        <svg viewBox="0 0 900 120" preserveAspectRatio="none" className="siphon">
          {[1, -1].map((k) => (
            <g key={k}>
              <path
                d={`M0 60 C300 ${k * 120} 520 ${120 - k * 120} 900 60`}
                stroke="#35162b"
                strokeWidth="16"
                fill="none"
              />
              <path
                d={`M0 60 C300 ${k * 120} 520 ${120 - k * 120} 900 60`}
                stroke="#ae627b"
                strokeDasharray="54 32 5 25"
                strokeWidth="7"
                fill="none"
              />
            </g>
          ))}
        </svg>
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
        const prev = fx.slice(0, index).filter((e) => e.target === event.target).length
        return (
          <div
            key={index}
            className={'point strike ' + event.target + ' ' + event.fx}
            style={css({
              '--delay': delay + 'ms',
              '--pop-x': (prev % 2 ? -16 : 13) + '%',
              '--pop-y': (prev % 3) * 19 + '%',
            })}
          >
            <div className="burst">
              <Graphic event={event} index={index} />
            </div>
            <NumberPop event={event} />
          </div>
        )
      })}
    </div>
  )
}
