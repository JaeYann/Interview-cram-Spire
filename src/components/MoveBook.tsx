import { useGameStore } from '../store/useGameStore'
import { bossTrackTitle, previewMusic } from '../audio/player'
import { newStage } from '../engine/interview'
import { useEffect, useLayoutEffect, useMemo, useRef, useState, type CSSProperties } from 'react'
import { bossPhases } from '../data/bossPhases'
import { enemies } from '../data/enemies'
import { answer, playCard, startBattle } from '../engine/combat'
import { dealQuestion } from '../engine/questionPicker'
import { accent, names } from '../ui'
import { bossCue } from './bossCue'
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
  const s = startBattle(enemies[enemy].domain, [], 0, 1)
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

const bossScenes = [
  { key: 'skill', name: '专属技能', icon: 'sword' },
  { key: 'phase', name: '阶段切换', icon: 'fire' },
  { key: 'death', name: '死亡动画', icon: 'skull' },
] as const

const bosses = [
  {
    enemy: 'examiner',
    floor: 5,
    turn: 1,
    skill: { title: '朱印驳回', text: '首回合举印。答错时朱印落下，造成 20 点伤害。' },
    phase: {
      title: bossPhases.examiner.name,
      text: '生命低于一半，重击升至 24 点，封卷护盾升至 14 点。',
    },
    death: { title: '考卷化灰', text: '朱砂印记破裂，批过的考卷在余烬中散开。一面通过。' },
  },
  {
    enemy: 'architect',
    floor: 10,
    turn: 1,
    skill: { title: '星轨三裁', text: '圆规绘出三道星轨，每击 6 点，护盾逐次抵扣。' },
    phase: {
      title: bossPhases.architect.name,
      text: '生命低于一半，每击升至 8 点。接口封锁时只能出一张牌。',
    },
    death: { title: '星轨崩解', text: '星轨错位，黄铜星仪脱轴碎落。二面通过，准备谈薪。' },
  },
  {
    enemy: 'hr',
    floor: 13,
    turn: 4,
    skill: { title: '金秤裁决', text: '金秤倾斜，筹码砸落。基础伤害 18 点，易伤时为 27 点。' },
    phase: {
      title: bossPhases.hr.name,
      text: '心理防线低于一半，金秤基础伤害升至 22 点，压价每击 7 点。',
    },
    death: { title: '羽落成契', text: '金羽和筹码落定，盖着火漆印的录用契约留在空中。' },
  },
  {
    enemy: 'redisson',
    floor: 3,
    turn: 1,
    skill: { title: '脑裂重击', text: '分布式锁砸落时，脑裂追加 6 点伤害，合计 22 点。' },
    phase: { title: bossPhases.redisson.name, text: '生命跌破一半，铁锁烧红。偶数回合看门狗仍会续期。' },
    death: { title: '锁链焚尽', text: '最后一击熔断锁链，看门狗再也无法续期。' },
  },
  {
    enemy: 'innodb',
    floor: 6,
    turn: 1,
    skill: { title: '双头狂击', text: '狂暴后，两颗头颅轮番出击，各造成 12 点伤害。' },
    phase: { title: bossPhases.innodb.name, text: '生命跌破一半，双头苏醒。偶数回合锁牌数增至两张。' },
    death: { title: '冰棱碎解', text: '两颗头颅随冰棱一同碎裂，死锁解除。' },
  },
  {
    enemy: 'fullgc',
    floor: 9,
    turn: 3,
    skill: { title: 'STW 停顿', text: '答对可打断停顿。答错受到 35 点伤害，下回合精力减 1。' },
    phase: { title: bossPhases.fullgc.name, text: '生命跌破一半，巨像的时钟倒转。留意下一次蓄力。' },
    death: { title: '时间坍缩', text: '巨像随最后一声钟鸣消失，停顿的世界重新运转。' },
  },
  {
    enemy: 'aqs',
    floor: 12,
    turn: 2,
    skill: { title: '同步连击', text: '三道攻势依次抵达。计入 CAS 自旋后，每击造成 10 点伤害。' },
    phase: { title: bossPhases.aqs.name, text: '生命跌破一半，统帅布下影阵。继续答对可击破同步屏障。' },
    death: { title: '万影归寂', text: '同步队列清空，统帅与万千残影一同消散。' },
  },
] as const

const roundLabel = { examiner: '一面', architect: '二面', hr: 'HR 面' } as const
function bossLabel(enemy: (typeof bosses)[number]['enemy']) {
  return enemy === 'examiner' || enemy === 'architect' || enemy === 'hr'
    ? roundLabel[enemy]
    : names[enemies[enemy].domain]
}
export const bossMoves = bosses.flatMap((boss) =>
  bossScenes.map(({ key, name }) => ({
    enemy: boss.enemy,
    floor: boss.floor,
    turn: boss.turn,
    scene: key,
    name,
    ...boss[key],
  })),
)

// 用和实战相同的答题流程跨越生命阈值，避免图鉴自行伪造伤害、转阶段和击杀战报。
export function previewBoss({ enemy, floor, turn, scene }: (typeof bossMoves)[number]) {
  const { domain, maxHp } = enemies[enemy]
  const s = startBattle(domain, [], 0, 1)
  if (enemy === 'examiner' || enemy === 'architect' || enemy === 'hr') {
    newStage(
      s,
      enemy === 'examiner' ? 'first_round' : enemy === 'architect' ? 'second_round' : 'hr_round',
    )
    s.phase = 'combat'
    s.step = s.map.at(-1)!.step
    s.encounter = { tier: 'boss', domain, hr: enemy === 'hr' }
  }
  s.floor = floor
  s.enemyId = enemy
  s.turn = scene === 'skill' ? turn : 1
  s.phaseTwo = scene === 'death' || (scene === 'skill' && enemy === 'innodb')
  s.enemyShield = 0
  s.enemyHp = s.phaseTwo ? Math.floor(maxHp * 0.4) : maxHp
  if (scene === 'phase') s.enemyHp = Math.ceil(maxHp / 2) + 1
  if (scene === 'death') s.enemyHp = 10
  s.barrier = enemy === 'aqs' ? 2 : 0
  dealQuestion(s, 0)
  const correct = s.question.answerIndex
  const result = answer(s, scene === 'skill' ? (correct + 1) % 4 : correct, 1000)
  result.events = result.events.filter((event) => event.fx !== 'curse')
  return result
}

function BossRack({ index, select }: { index: number; select: (index: number) => void }) {
  const bossIndex = Math.floor(index / bossScenes.length)
  const sceneIndex = index % bossScenes.length
  return (
    <nav className="move-rack boss-rack" aria-label="首领招式">
      <div>
        <Flourish>三轮面试 · 四域首领</Flourish>
        <div className="move-row boss-portraits" role="group" aria-label="选择首领">
          {bosses.map(({ enemy, floor }, i) => {
            const { domain, name } = enemies[enemy]
            return (
              <button
                key={enemy}
                style={accent(domain)}
                aria-label={bossLabel(enemy) + ' · ' + name}
                title={name + ' · ' + bossTrackTitle(enemy)}
                aria-pressed={bossIndex === i}
                onClick={() => select(i * bossScenes.length + sceneIndex)}
              >
                <span>
                  <Monster id={enemy} floor={floor} />
                </span>
                {bossLabel(enemy)}
              </button>
            )
          })}
        </div>
      </div>
      <div>
        <Flourish>演示</Flourish>
        <div className="move-row boss-scenes" role="group" aria-label="选择演示">
          {bossScenes.map(({ key, name, icon }, i) => (
            <button
              key={key}
              aria-pressed={sceneIndex === i}
              onClick={() => select(bossIndex * bossScenes.length + i)}
            >
              <span>
                <Art id={icon} size={36} />
              </span>
              {name}
            </button>
          ))}
        </div>
      </div>
    </nav>
  )
}

const chapters = [
  { id: 'boss', title: '首领图鉴', icon: 'crown' },
  { id: 'normal', title: '常规招式', icon: 'sword' },
] as const
type Chapter = (typeof chapters)[number]['id']

export function MoveBook({ close }: { close: () => void }) {
  const [page, setPage] = useState({
    chapter: 'boss' as Chapter,
    boss: 0,
    normal: 0,
    play: 0,
    slow: false,
  })
  const { chapter, play, slow } = page
  const isBoss = chapter === 'boss'
  const index = page[chapter]
  const entries = isBoss ? bossMoves : moves
  const stage = useRef<HTMLDivElement>(null)
  // Slow only this replay, including the windup, impacts and damage numbers.
  useLayoutEffect(() => {
    if (!slow) return
    stage.current?.getAnimations?.({ subtree: true }).forEach((animation) => {
      animation.playbackRate = 0.35
    })
  }, [play, slow])
  const move = entries[index]
  const { events, cue } = useMemo(() => {
    if ('scene' in move) {
      const state = previewBoss(move)
      return { events: state.events, cue: bossCue(state) }
    }
    return { events: previewEvents(move), cue: undefined }
  }, [move])
  const theme = cue?.id ?? null
  useEffect(() => {
    previewMusic(theme)
    return () => previewMusic(null)
  }, [theme])
  const hits = events.filter((e) => e.kind === 'damage')
  const motion =
    hits[0]?.target === 'enemy'
      ? 'hit-enemy perform-' + hits[0].fx
      : hits.length
        ? 'hit-player suffer-' + hits[0].fx
        : ''
  function turn(offset: number, slow = false) {
    setPage((page) => ({
      ...page,
      [page.chapter]: (page[page.chapter] + offset + entries.length) % entries.length,
      play: page.play + 1,
      slow,
    }))
  }

  useEffect(() => {
    function keyboard(event: KeyboardEvent) {
      if (event.metaKey || event.altKey || event.ctrlKey || useGameStore.getState().overlay) return
      if (event.key === 'Escape') close()
      if (event.key === 'ArrowLeft') turn(-1)
      if (event.key === 'ArrowRight') turn(1)
    }
    window.addEventListener('keydown', keyboard)
    return () => window.removeEventListener('keydown', keyboard)
  }, [close, entries])

  return (
    <main className="world move-book">
      <header className="ironbar">
        <button className="move-back" onClick={close} title="返回大厅 (Esc)">
          <Art id="tower" size={27} />
          返回大厅
        </button>
        <h1 className="sr-only">招式图鉴</h1>
        <div className="book-chapters" role="group" aria-label="图鉴章节">
          {chapters.map(({ id, title, icon }) => (
            <button
              key={id}
              aria-pressed={chapter === id}
              onClick={() => setPage((p) => ({ ...p, chapter: id, play: p.play + 1, slow: false }))}
            >
              <Art id={icon} size={28} /> {title}
            </button>
          ))}
        </div>
        <button
          className="num"
          title="音乐与音效"
          aria-label="音乐与音效"
          onClick={() => useGameStore.getState().show('audio')}
        >
          ♫　
          {String(index + 1).padStart(2, '0')} / {entries.length}
        </button>
      </header>
      <section className="move-field">
        <Dungeon />
        <div className="move-caption" aria-live="polite" aria-atomic="true">
          <Flourish>
            {theme ? bossLabel(theme) : index < playerMoves.length ? '求职者' : '考官'} · {move.name}
          </Flourish>
          <h2>{move.title}</h2>
          <p>{move.text}</p>
          {theme && <div className="move-theme">♫　{bossTrackTitle(theme)}</div>}
        </div>
        <div
          ref={stage}
          className={['move-show', motion, cue?.className].join(' ')}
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
                <Monster id={move.enemy} floor={move.floor} phase2={cue?.enraged} />
              </div>
              <span>{enemies[move.enemy].name}</span>
            </div>
          </div>
          <VfxLayer
            speed={slow ? 0.35 : 1}
            events={events}
            boss={cue}
            charge={'fx' in move && move.fx === 'charge'}
            thorns={'fx' in move && move.fx === 'thorns'}
          />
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
      {isBoss ? (
        <BossRack index={index} select={(next) => turn(next - index)} />
      ) : (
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
      )}
    </main>
  )
}
