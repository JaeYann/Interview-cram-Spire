import { useEffect, useLayoutEffect, useMemo, useRef, useState, type CSSProperties } from 'react'
import { enemies } from '../data/enemies'
import { answer, playCard, startRun } from '../engine/combat'
import { applyIntent } from '../engine/intents'
import { Art, Flourish } from './Art'
import { Dungeon } from './Dungeon'
import { Hero } from './Hero'
import { Monster } from './Monster'
import { VfxLayer } from './VfxLayer'
import '../move-book.css'

const playerMoves = [
  {
    fx: 'critical',
    icon: 'fire',
    name: '暴击',
    title: '并发暴击',
    enemy: 'assassin',
    floor: 10,
    text: '在 JUC 区域，10 秒内答对，伤害提升 35%。',
  },
  {
    fx: 'slash',
    icon: 'sword',
    name: '斩击',
    title: '迎锋一斩',
    enemy: 'slime',
    floor: 1,
    text: '答对首题造成 22 点伤害，连击越高，斩击越重。',
  },
  {
    fx: 'pierce',
    icon: 'bolt',
    name: '穿甲',
    title: '反客为主',
    enemy: 'twins',
    floor: 1,
    text: '无视护盾，造成 14 点伤害。本回合敌人攻击减半。',
  },
  {
    fx: 'guard',
    icon: 'shield',
    name: '格挡',
    title: '深呼吸稳住',
    enemy: 'reaper',
    floor: 1,
    text: '打出话术牌，获得 12 点护盾，抵挡本回合的伤害。',
  },
  {
    fx: 'purify',
    icon: 'star',
    name: '净化',
    title: 'Minor GC',
    enemy: 'leak',
    floor: 7,
    text: '每净化一张诅咒，获得 8 点护盾，恢复 4 点心态。',
  },
  {
    fx: 'heal',
    icon: 'heart',
    name: '回血',
    title: '顿悟',
    enemy: 'ghost',
    floor: 4,
    text: '错题重答正确，恢复 5 点心态，额外造成 8 点伤害。',
  },
] as const

const enemyMoves = [
  {
    fx: 'heavy_attack',
    icon: 'tower',
    name: '重击',
    title: '巨键压顶',
    enemy: 'bigkey',
    floor: 1,
    text: '答错时巨魔砸向地面，造成 17 点伤害。',
  },
  {
    fx: 'multi_attack',
    icon: 'feather',
    name: '连击',
    title: '蛛刺齐射',
    enemy: 'spider',
    floor: 4,
    text: '答错时连击三次，每击 6 点伤害，逐次消耗护盾。',
  },
  {
    fx: 'drain',
    icon: 'cup',
    name: '吸血',
    title: '回表吸血',
    enemy: 'vampire',
    floor: 4,
    text: '造成 10 点伤害，按实际伤害回血，并获得其一半的护盾。',
  },
  {
    fx: 'curse',
    icon: 'skull',
    name: '诅咒',
    title: '阻塞诅咒',
    enemy: 'bigkey',
    floor: 1,
    text: '回合开始时，向弃牌堆塞入一张「知识盲区」。',
  },
  {
    fx: 'charge',
    icon: 'gem',
    name: '蓄力',
    title: 'STW 蓄力',
    enemy: 'fullgc',
    floor: 9,
    text: '巨像刻下符文，下一回合将发动停顿重击。',
  },
  {
    fx: 'ultimate',
    icon: 'crown',
    name: '终结',
    title: 'STW 停顿',
    enemy: 'fullgc',
    floor: 9,
    text: '答对可打断。答错受到 35 点伤害，下回合精力减 1。',
  },
  {
    fx: 'block',
    icon: 'lock',
    name: '叠甲',
    title: '主从联防',
    enemy: 'twins',
    floor: 1,
    text: '双子卫士共用 12 点护盾。穿甲攻击可以绕过防守。',
  },
  {
    fx: 'thorns',
    icon: 'eye',
    name: '荆棘',
    title: '石刺反击',
    enemy: 'gargoyle',
    floor: 7,
    text: '石像鬼竖起尖刺，受到攻击时反弹 4 点伤害。',
  },
] as const

export const moves = [...playerMoves, ...enemyMoves] as const

// 在独立的固定种子局面上执行一次真实结算，演示不会读写玩家的进度和错题本。
export function previewEvents({ fx, enemy, floor }: (typeof moves)[number]) {
  const s = startRun(enemies[enemy].domain, [], 0, 1)
  s.floor = floor
  s.enemyId = enemy
  s.hp = 80
  s.enemyHp = enemies[enemy].maxHp - (fx === 'drain' ? 10 : 0)
  s.enemyShield = fx === 'pierce' ? 12 : 0
  s.events = []
  const correct = s.question.answerIndex
  switch (fx) {
    case 'critical':
    case 'slash':
    case 'heal':
      if (fx === 'heal') s.historyIds = [s.question.id]
      return answer(s, correct, 1000).events
    case 'pierce':
    case 'guard':
    case 'purify': {
      const cardId = { pierce: 'reverse_interview', guard: 'deep_breath', purify: 'minor_gc' } as const
      s.hand = [{ uid: 'demo', cardId: cardId[fx] }]
      if (fx === 'purify') s.hand.push({ uid: 'curse', cardId: 'knowledge_gap_curse' })
      return playCard(s, 'demo', 1000).events
    }
    default:
      s.turn = enemies[enemy].intents.findIndex((move) => move.kind === fx) + 1
      if (fx === 'block' || fx === 'thorns' || fx === 'curse' || fx === 'charge') {
        applyIntent(s)
        // 不把区域附带的手牌 TTL 误认为怪物的诅咒。
        return s.events.filter((event) => event.fx === fx)
      }
      // 只演示本次攻势，省略答错后附带的通用诅咒。
      return answer(s, (correct + 1) % 4, 1000).events.filter((event) => event.fx !== 'curse')
  }
}

export function MoveBook({ close }: { close: () => void }) {
  const [{ index, play, slow }, setPage] = useState({ index: 0, play: 0, slow: false })
  const stage = useRef<HTMLDivElement>(null)
  // Slow only this replay, including the windup, impacts and damage numbers.
  useLayoutEffect(() => {
    if (!slow) return
    stage.current?.getAnimations?.({ subtree: true }).forEach((animation) => {
      animation.playbackRate = 0.35
    })
  }, [play, slow])
  const move = moves[index]
  const events = useMemo(() => previewEvents(move), [move])
  const hits = events.filter((e) => e.kind === 'damage')
  const motion =
    hits[0]?.target === 'enemy'
      ? 'hit-enemy perform-' + hits[0].fx
      : hits.length
        ? 'hit-player suffer-' + move.fx
        : ''
  function turn(offset: number, slow = false) {
    setPage((page) => ({
      index: (page.index + offset + moves.length) % moves.length,
      play: page.play + 1,
      slow,
    }))
  }

  useEffect(() => {
    function keyboard(event: KeyboardEvent) {
      if (event.metaKey || event.altKey || event.ctrlKey) return
      if (event.key === 'Escape') close()
      if (event.key === 'ArrowLeft') turn(-1)
      if (event.key === 'ArrowRight') turn(1)
    }
    window.addEventListener('keydown', keyboard)
    return () => window.removeEventListener('keydown', keyboard)
  }, [close])

  return (
    <main className="world move-book">
      <header className="ironbar">
        <button className="move-back" onClick={close} title="返回大厅 (Esc)">
          <Art id="tower" size={27} />
          返回大厅
        </button>
        <h1>招式图鉴</h1>
        <span className="num">
          {String(index + 1).padStart(2, '0')} / {moves.length}
        </span>
      </header>
      <section className="move-field">
        <Dungeon />
        <div className="move-caption" aria-live="polite" aria-atomic="true">
          <Flourish>
            {index < playerMoves.length ? '求职者' : '考官'} · {move.name}
          </Flourish>
          <h2>{move.title}</h2>
          <p>{move.text}</p>
        </div>
        <div
          ref={stage}
          className={'move-show ' + motion}
          key={play}
          style={{ '--blows': hits.length } as CSSProperties}
        >
          <div className="battleground">
            <div className="move-actor player">
              <div className="figure">
                <Hero />
              </div>
              <span>求职者</span>
            </div>
            <div className="move-actor foe">
              <div className="figure">
                <Monster id={move.enemy} floor={move.floor} />
              </div>
              <span>{enemies[move.enemy].name}</span>
            </div>
          </div>
          <VfxLayer events={events} charge={move.fx === 'charge'} thorns={move.fx === 'thorns'} />
        </div>
        <div className="move-controls">
          <button className="brass" onClick={() => turn(-1)} aria-label="上一招" title="上一招 (←)">
            ‹
          </button>
          <span className="still-hint">系统已减少动态效果</span>
          <button className="royal" onClick={() => turn(0)} aria-label="重播招式">
            重播
          </button>
          <button className="brass slow-replay" onClick={() => turn(0, true)} title="以 0.35 倍速重播">
            慢放
          </button>
          <button className="brass" onClick={() => turn(1)} aria-label="下一招" title="下一招 (→)">
            ›
          </button>
        </div>
      </section>
      <nav className="move-rack" aria-label="选择招式">
        {[playerMoves, enemyMoves].map((group, i) => (
          <div key={i}>
            <Flourish>{i ? '考官' : '求职者'}</Flourish>
            <div className="move-row">
              {group.map((item) => (
                <button
                  key={item.fx}
                  aria-pressed={item === move}
                  title={item.title}
                  onClick={() => turn(moves.indexOf(item) - index)}
                >
                  <span>
                    <Art id={item.icon} size={36} />
                  </span>
                  {item.name}
                </button>
              ))}
            </div>
          </div>
        ))}
      </nav>
    </main>
  )
}
