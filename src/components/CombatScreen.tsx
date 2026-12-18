import { Home } from 'lucide-react'
import { useGameStore } from '../store/useGameStore'
import { Dungeon } from './Dungeon'
import { Art, relicMarks } from './Art'
import { Hero } from './Hero'
import { Monster } from './Monster'
import { Tools } from './TitleScreen'
import { QuestionPanel } from './QuestionPanel'
import { HandBar } from './HandBar'
import { getFloor, getIntent, getStatuses } from '../engine/combat'
import { bossCue } from './bossCue'
import { VfxLayer, useVitals } from './VfxLayer'
import type { IntentKind } from '../data/enemies'
import { useState, type CSSProperties, type ComponentProps } from 'react'
import { stageNames } from '../engine/mapGenerator'
import { relics } from '../data/relics'
import type { GameState } from '../engine/types'
import { names, rules } from '../ui'

function Coins() {
  return (
    <svg
      className="chip-mark"
      width="29"
      height="29"
      viewBox="0 0 36 36"
      role="img"
      aria-label="薪资筹码"
      stroke="#1f1008"
      strokeLinejoin="round"
    >
      <path d="M5 10L17 3L28 5L34 14L32 25L23 33L10 32L2 23Z" fill="#885023" strokeWidth="3" />
      <path d="M4 11L14 3L25 4L31 13L28 23L19 29L8 27L2 20Z" fill="#da963c" strokeWidth="2" />
      <path
        d="M4 16L5 11L15 4L25 5L28 10L23 8L14 8L9 12ZM5 23L13 25L23 23L18 27L10 26Z"
        fill="#fff29f"
        stroke="none"
      />
      <path d="M16 9L23 15L16 23L10 17Z" fill="#774222" strokeWidth="2" />
      <path
        d="M10 17L16 23L23 15M17 30L17 32M23 28L23 30M28 24L29 26"
        fill="none"
        stroke="#ffe487"
        strokeWidth="2"
      />
    </svg>
  )
}

export function TopBar({ s, hp = s.hp }: { s: GameState; hp?: number }) {
  const show = useGameStore((g) => g.show)
  const stage = stageNames[s.stage]
  const title = s.gender === 'female' ? '女求职者' : '男求职者'
  const hr = s.stage === 'hr_round'
  const topic = hr ? '终面谈薪' : s.encounter ? names[s.encounter.domain] : stage.split(' · ')[1]
  return (
    <header className="ironbar top-bar">
      <div className="identity">
        <button onClick={() => show('leave')} aria-label="返回首页" title={title + ' · 返回首页'}>
          <Home size={19} />
          <Hero gender={s.gender} avatar />
        </button>
        <span>{title}</span>
      </div>
      <div title="心态">
        <Art id="heart" />
        <b className="num">
          {hp}/{s.maxHp}
        </b>
      </div>
      {s.phase === 'combat' || s.phase === 'answer_feedback' ? (
        <div title="连击" className="combo-count">
          <Art id="fire" />
          <b className="num">{s.combo}</b>
          <span>连击</span>
        </div>
      ) : (
        <button aria-label="查看整副牌组" className="deck-check" onClick={() => show('deck')}>
          <Art id="book" />
          <b className="num">{s.deck.length}</b>
          <span>牌组</span>
        </button>
      )}
      <div className="coin-count" title="薪资筹码">
        <Coins />
        <b className="num">{s.coins}</b>
        <span>筹码</span>
      </div>
      <div className="path-info" title={stage}>
        <Art id="tower" />
        {stage.split(' · ')[0]}{' '}
        <b className="num">
          {s.step}/{hr ? 3 : 5}
        </b>
        <span className="place">
          {topic} · {s.adventure ? '简历深挖' : '经典试炼'}
          {s.retried && ' · 复试重考'}
        </span>
      </div>
      <Tools game />
      {!!s.relics.length && (
        <div className="medals">
          {s.relics.map((id) => (
            <button key={id} onClick={() => show('relics')} aria-label={relics[id].name}>
              <Art id={relicMarks[id]} />
              <span className="tip">
                <b>{relics[id].name}</b>
                {relics[id].description}
              </span>
            </button>
          ))}
        </div>
      )}
    </header>
  )
}

function Vitals({
  hp,
  max,
  shield,
  enemy = false,
  defense = false,
}: {
  hp: number
  max: number
  shield: number
  enemy?: boolean
  defense?: boolean
}) {
  return (
    <div className="hp">
      {defense && <span className="mental-defense">心理防线</span>}
      <div className="hp-fill" style={{ width: (hp * 100) / max + '%' }} />
      <b className="num">
        {hp}/{max}
      </b>
      {(!enemy || shield > 0) && (
        <div className="block-icon">
          <Art id="shield" size={49} />
          <span className="num">{shield}</span>
        </div>
      )}
    </div>
  )
}

type Mark = ComponentProps<typeof Art>['id']
const statusArt: Record<string, Mark> = {
  weak: 'feather',
  vulnerable: 'skull',
  ttl: 'fire',
  locked: 'lock',
  limit: 'key',
  isolated: 'shield',
  snapshot: 'book',
  energy: 'bolt',
  attack: 'sword',
  thorns: 'star',
  shield: 'shield',
  barrier: 'shield',
  phase: 'crown',
  queue: 'scroll',
  charge: 'bolt',
  drain: 'heart',
  heap: 'cup',
  curse: 'skull',
}
function Conditions({ s, target }: { s: GameState; target: 'player' | 'enemy' }) {
  const tags = getStatuses(s, target)
  if (!tags.length) return null
  return (
    <div className={'conditions ' + (tags.length > 2 ? 'many' : '')}>
      {tags.map((t, i) => (
        <span tabIndex={0} className="condition" key={t.name + i}>
          <Art id={statusArt[t.id] ?? 'gem'} size={23} />
          <span>{t.name}</span>
          {t.turns !== null && <b className="num">{t.turns}</b>}
          <span className="tip">
            <b>
              {t.name} · {t.turns !== null ? '剩余 ' + t.turns + ' 回合' : '持续生效'}
            </b>
            {t.description}
          </span>
        </span>
      ))}
    </div>
  )
}

function Sign({ kind }: { kind: IntentKind }) {
  if (kind === 'multi_attack')
    return (
      <div className="double-blades">
        <Art id="sword" size={42} />
        <Art id="sword" size={42} />
      </div>
    )
  if (kind === 'heavy_attack')
    return (
      <svg
        className="intent-drawn"
        viewBox="0 0 60 60"
        stroke="#190e07"
        strokeWidth="4"
        strokeLinejoin="round"
      >
        <path d="M44 6 5 48 12 55 50 10Z" fill="#a25822" />
        <path d="M26 4 12 18 40 47 56 31Z" fill="#732514" />
        <path d="M23 1 9 15 17 25 32 9ZM48 23 33 39 41 49 59 32Z" fill="#e8c08d" />
        <path d="M32 14 30 27 38 24 35 34" fill="none" stroke="#ffc061" strokeWidth="3" />
      </svg>
    )
  if (kind === 'drain')
    return (
      <svg className="intent-drawn" viewBox="0 0 48 48">
        <path
          d="M25 2C21 16 6 20 9 33C12 49 38 51 40 31Q41 20 25 2Z"
          fill="#972733"
          stroke="#180914"
          strokeWidth="4"
        />
        <path d="M21 20Q11 29 20 36Q16 29 23 26Z" fill="#f5bf91" />
      </svg>
    )
  if (kind === 'thorns')
    return (
      <svg className="intent-drawn" viewBox="0 0 48 48">
        <path
          fill="#ce924b"
          stroke="#1c0d06"
          strokeWidth="3"
          d="M24 1 30 13 42 6 36 19 47 24 34 29 41 42 28 36 24 47 18 35 6 41 12 29 1 24 13 19 7 6 20 13Z"
        />
        <circle cx="24" cy="24" r="8" fill="#563527" />
      </svg>
    )
  const marks = {
    attack: 'sword',
    block: 'shield',
    charge: 'skull',
    debuff: 'eye',
    curse: 'skull',
    ultimate: 'bolt',
  } as const
  return <Art id={marks[kind]} size={49} />
}

function IntentBanner({ s }: { s: GameState }) {
  const move = getIntent(s)
  const other =
    move.kind !== 'attack' &&
    move.kind !== 'heavy_attack' &&
    move.kind !== 'multi_attack' &&
    move.kind !== 'drain' &&
    move.kind !== 'ultimate'
  return (
    <div tabIndex={0} className={'intent tell ' + move.kind}>
      <Sign kind={move.kind} />
      <b className={'num ' + (move.preview.length >= 3 ? 'word' : '')}>{move.preview}</b>
      <span>{other ? '答错 ' + move.damage : move.name}</span>
      <div className="tip">
        <b>{move.name}</b>
        {move.description}
      </div>
    </div>
  )
}

function battleLine(s: GameState) {
  const female = s.gender === 'female'
  const hr = s.stage === 'hr_round'
  if (!s.hp) return '记下这一题。'
  if (s.feedback?.correct) {
    if (hr) return s.enemyHp ? '有商量的余地。' : '条件谈妥了。'
    return female ? '落笔，破阵！' : '正中要害！'
  }
  if (s.feedback) return female ? '再理一遍。' : '稳住，别慌！'
  if (hr) return '先谈薪酬结构。'
  if (s.isFollowUp) return '追问？请讲。'
  if (s.shield > 0) return '有所准备。'
  return female ? '且看我落笔。' : '翻到这一页。'
}

function HeroSpeech({ s }: { s: GameState }) {
  const role = s.gender === 'female' ? '女求职者' : '男求职者'
  const line = battleLine(s)
  return (
    <aside className="hero-speech" aria-label={role + '说'} key={line}>
      <Hero gender={s.gender} avatar />
      {line}
    </aside>
  )
}

function Fighters({ s, me }: { s: GameState; me: ReturnType<typeof useVitals> }) {
  const cfg = getFloor(s),
    foe = useVitals(s, 'enemy')
  return (
    <>
      <section className="actor player">
        <HeroSpeech s={s} />
        <div className="figure">
          <Hero gender={s.gender} />
        </div>
        <Vitals {...me} max={s.maxHp} />
        <div className="under">
          <Conditions s={s} target="player" />
          <h3 className="my-name">{s.gender === 'female' ? '女求职者' : '男求职者'}</h3>
          <div className="journal" aria-live="polite">
            {s.logs.slice(-2).map((l, i) => (
              <p key={l + i}>{l}</p>
            ))}
          </div>
        </div>
      </section>
      <section className="actor foe">
        <IntentBanner s={s} />
        <div className="figure">
          <Monster floor={s.floor} id={s.enemyId} phase2={s.phaseTwo} />
        </div>
        <Vitals {...foe} max={cfg.maxHp} enemy defense={s.stage === 'hr_round'} />
        <div className="under">
          <Conditions s={s} target="enemy" />
          <h3 title={cfg.enemyTitle} className={s.adventure ? 'custom-name' : ''}>
            {cfg.tier !== 'normal' && <em>{cfg.tier === 'elite' ? '精英' : 'BOSS'}</em>}
            {cfg.enemyName}
          </h3>
          {s.stage === 'hr_round' ? (
            <div className="env salary-rule" title={cfg.specialDesc}>
              谈薪 · 答偏扣 10 筹码
            </div>
          ) : (
            <>
              <p title={cfg.specialDesc}>{s.adventure ? cfg.enemyTitle : cfg.specialDesc}</p>
              <div className="env" title={rules[cfg.domain]}>
                {cfg.domain === 'jvm' ? (
                  <>
                    堆内存 {s.heap}%
                    <span>
                      <i style={{ width: s.heap + '%' }} />
                    </span>
                  </>
                ) : cfg.domain === 'redis' ? (
                  'TTL · 偶数回合手牌过期'
                ) : cfg.domain === 'mysql' ? (
                  '慢查询 · 15 秒'
                ) : (
                  '并发暴击 · 10 秒'
                )}
              </div>
            </>
          )}
        </div>
      </section>
    </>
  )
}
export function CombatScreen({ s, resolving }: { s: GameState; resolving: boolean }) {
  const me = useVitals(s, 'player')
  const boss = bossCue(s)
  const [thawed, setThawed] = useState(-1)
  const blows = s.events.filter((e) => e.fx === 'multi_attack' && e.kind === 'damage').length
  const foeAttack = s.events.find((e) => e.target === 'player' && e.kind === 'damage')
  const strike = s.events.find((e) => e.target === 'enemy' && e.kind === 'damage')
  const hit = strike ? 'hit-enemy' : foeAttack ? 'hit-player' : ''
  return (
    <main
      style={{ '--blows': blows } as CSSProperties}
      onAnimationEnd={(e) => {
        if (e.animationName === 'time-stop' && e.target === e.currentTarget) setThawed(s.eventId)
      }}
      className={[
        'world combat',
        boss?.className ?? '',
        hit,
        foeAttack?.fx === 'ultimate' && thawed !== s.eventId ? 'time-frozen' : '',
        foeAttack ? 'suffer-' + foeAttack.fx : '',
        strike ? 'perform-' + strike.fx : '',
      ].join(' ')}
    >
      <Dungeon battle />
      <TopBar s={s} hp={me.hp} />
      <div className="battleground">
        <Fighters s={s} me={me} />
        <QuestionPanel s={s} resolving={resolving} />
      </div>
      <HandBar s={s} />
      <VfxLayer
        key={s.eventId}
        events={s.events}
        boss={boss}
        charge={s.phase === 'combat' && getIntent(s).kind === 'charge'}
        thorns={s.thorns > 0}
      />
    </main>
  )
}
