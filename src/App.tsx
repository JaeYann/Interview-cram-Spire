import { courseUrl, courseName } from './data/course'
import { bossHold } from './components/bossCue'
import { sequence } from './components/VfxLayer'
import { useEffect, useRef, useState } from 'react'
import { X } from 'lucide-react'
import { useGameStore } from './store/useGameStore'
import type { GameState } from './engine/types'
import { CAMP_HEAL } from './engine/combat'
import { TitleScreen } from './components/TitleScreen'
import { ResumeForgeScreen } from './components/ResumeForgeScreen'
import { CombatScreen, TopBar } from './components/CombatScreen'
import { MistakeBook, ResumeExport } from './components/MistakeBook'
import { Art, Flourish, relicMarks } from './components/Art'
import { Dungeon } from './components/Dungeon'
import { CardFace } from './components/HandBar'
import { cards } from './data/cards'
import { relics } from './data/relics'
import { getFloor } from './data/enemies'
import { domains, names, rules } from './ui'

function OverlayView() {
  const { run: s, overlay, show, home } = useGameStore()
  const dialog = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const node = dialog.current
    node?.showModal()
    return () => node?.close()
  }, [])
  const close = () => show(null)
  return (
    <dialog
      className={'paper-dialog ' + overlay}
      ref={dialog}
      onCancel={(e) => {
        e.preventDefault()
        close()
      }}
      onClick={(e) => {
        if (e.target === dialog.current) close()
      }}
      aria-label="尖塔手记"
    >
      <div className="dialog-inner">
        <button aria-label="关闭" className="close" onClick={close}>
          <X />
        </button>
        {overlay === 'book' && <MistakeBook />}
        {overlay === 'help' && (
          <div className="manual">
            <h2>
              <Art id="book" /> 登塔手册
            </h2>
            <p>
              经典题库按 B 站{' '}
              <a className="course-link" target="_blank" href={courseUrl} rel="noopener noreferrer">
                {courseName}
              </a>{' '}
              的四个篇章考点改编。答题后可从卷轴和错题本回看对应分集。
            </p>
            <p>
              穿过四个区域，击败第 12 层的 AQS 队列统帅。心态降至 0
              时本局结束。擅长领域决定「引导话题」换来的题目，普通试炼从 Redis
              开始，简历深挖根据技术命中安排路线。
            </p>
            <h3>一回合，一道题</h3>
            <p>
              先点击手牌，消耗精力获得提示、护盾或伤害加成。每回合通常有 3 点精力、4
              张手牌。剩下的精力和护盾会在下回合刷新。
            </p>
            <p>
              点击选项或按 <b>1–4</b> 作答。答对造成 18 点基础伤害，连击每层加 4，最多 5
              层。精英追问连对加 15 穿甲。答对曾错的题目另加 8 伤害，回复 5 心态。
            </p>
            <p>
              答错会受到意图所示的攻击，先扣护盾，再扣心态。用 1
              精力净化「知识盲区」，每张留到回合末的诅咒会扣 4 心态。读完解析按 <b>空格或回车</b> 继续。
            </p>
            {s && (
              <>
                <h3>
                  第 {s.floor} 层 · {getFloor(s).enemyName}
                </h3>
                <p>{getFloor(s).specialDesc}</p>
              </>
            )}
            <h3>意图与状态</h3>
            <p>
              考官按招式循环行动。护盾、诅咒和负面状态可在回合开始时生效，攻击在答错时结算。把鼠标停在意图或血条下的印记上可查看详情。易伤使受到的攻击增加
              50%，虚弱使作答伤害降低 25%。
            </p>
            <h3>区域法则</h3>
            {domains.map((d) => (
              <p key={d}>
                <strong>{names[d]}　</strong>
                {rules[d]}
              </p>
            ))}
            <h3>奖励与营地</h3>
            <p>
              过关选择一份奖励。每三层有一位首领，前 3 位首领身后设有营地，可回复 {CAMP_HEAL}{' '}
              心态或永久移除一张牌。
            </p>
            <p>战斗中打开手记或牌堆会暂停计时。刷新后保留最佳战绩与历史错题，本局进度会结束。</p>
          </div>
        )}
        {overlay === 'leave' && (
          <div className="text-center">
            <h2>结束本局面试？</h2>
            <p>本局进度将结束，已记录的错题和最佳战绩会保留。</p>
            <div className="actions">
              <button className="brass" onClick={close}>
                继续战斗
              </button>
              <button className="royal" onClick={home}>
                返回首页
              </button>
            </div>
          </div>
        )}
        {s && overlay === 'relics' && (
          <>
            <h2>简历遗物</h2>
            {s.relics.map((id) => (
              <div className="item" key={id}>
                <Art id={relicMarks[id]} />
                <b>{relics[id].name}</b>
                {relics[id].description}
              </div>
            ))}
          </>
        )}
        {s && (overlay === 'draw' || overlay === 'discard') && (
          <>
            <h2>{overlay === 'draw' ? '抽牌堆' : '弃牌堆'}</h2>
            <p className="text-center">
              {overlay === 'draw'
                ? '牌张按名称排列，实际抽取顺序隐藏。'
                : '抽牌堆用尽时，弃牌会重新洗入抽牌堆。'}
            </p>
            {Array.from(overlay === 'draw' ? s.drawPile : s.discardPile)
              .sort((a, b) => a.cardId.localeCompare(b.cardId))
              .map((c) => (
                <div className="item" key={c.uid}>
                  <b>
                    {cards[c.cardId].name} · {cards[c.cardId].cost} 费
                  </b>
                  {cards[c.cardId].description}
                </div>
              ))}
          </>
        )}
      </div>
    </dialog>
  )
}

function Rewards({ s }: { s: GameState }) {
  const send = useGameStore((g) => g.send)
  return (
    <>
      <Art id="crown" size={60} />
      <h1>第 {s.floor} 层攻克</h1>
      <Flourish>选择一份奖励</Flourish>
      <div className="rewards">
        {s.rewards.map((r, i) => (
          <button key={r.id} className="reward" onClick={() => send({ type: 'reward', index: i })}>
            {r.type === 'card' ? (
              <CardFace id={r.id} />
            ) : (
              <div className="relic-reward">
                <div>
                  <Art id={relicMarks[r.id]} size={77} />
                </div>
                <small>遗物 · {names[relics[r.id].domain]}</small>
                <h3>{relics[r.id].name}</h3>
                <p>{relics[r.id].description}</p>
              </div>
            )}
          </button>
        ))}
      </div>
      <p>{s.floor % 3 === 0 ? '领取后前往营地休整' : '领取后进入第 ' + (s.floor + 1) + ' 层'}</p>
    </>
  )
}
function Campfire({ s }: { s: GameState }) {
  const [remove, toggle] = useState(false),
    send = useGameStore((g) => g.send)
  return (
    <>
      <Art id="fire" size={76} />
      <h1>篝火营地</h1>
      <Flourish>第 {s.floor} 层 · 休整</Flourish>
      {remove ? (
        <>
          <p>选择一张牌，永久移出本局牌组。</p>
          <div className="removable">
            {s.deck.map((c) => (
              <button
                key={c.uid}
                className="brass"
                title={cards[c.cardId].description}
                onClick={() => send({ type: 'camp', uid: c.uid })}
              >
                {cards[c.cardId].name}
              </button>
            ))}
          </div>
          <button className="brass" onClick={() => toggle(false)}>
            返回营地
          </button>
        </>
      ) : (
        <>
          <p>
            心态{' '}
            <strong className="num">
              {s.hp}/{s.maxHp}
            </strong>
            　·　牌组 <strong className="num">{s.deck.length}</strong> 张
          </p>
          <p>休整一次，随后进入第 {s.floor + 1} 层。</p>
          <div className="actions">
            <button className="royal" onClick={() => send({ type: 'camp', uid: 'heal' })}>
              <Art id="heart" /> 回复 {CAMP_HEAL} 心态
            </button>
            <button className="brass" onClick={() => toggle(true)}>
              移除一张牌
            </button>
          </div>
        </>
      )}
    </>
  )
}

function Summary({ s }: { s: GameState }) {
  const { start, show, home } = useGameStore()
  const won = s.phase === 'victory'
  return (
    <>
      <Art id={won ? 'crown' : 'skull'} size={87} />
      <h1>{won ? '登顶尖塔' : '面试失败'}</h1>
      <Flourish>
        {won ? '十二层全部攻克' : '止步第 ' + s.floor + ' 层 · ' + getFloor(s).enemyName}
      </Flourish>
      <p>
        {s.adventure
          ? '简历深挖 · ' + (s.adventure.source === 'ai' ? 'AI 面试官' : '离线面试官')
          : '普通试炼'}
      </p>
      <div className="stats">
        {[
          ['答对题数', s.correct + '/' + s.answered],
          ['命中率', Math.round((s.correct * 100) / Math.max(1, s.answered)) + '%'],
          ['最高连击', s.bestCombo],
          ['本局错题', s.mistakes.length],
        ].map(([title, value]) => (
          <div key={title}>
            <b className="num">{value}</b>
            {title}
          </div>
        ))}
      </div>
      <div className="actions">
        <button className="brass" onClick={home}>
          返回首页
        </button>
        {s.adventure && <ResumeExport />}
        <button className="brass" onClick={() => show('book')}>
          <Art id="book" size={24} /> 错题复盘
        </button>
        <button className="royal" onClick={() => start(s.adventure)}>
          再战一局
        </button>
      </div>
    </>
  )
}
function AfterBattle({ s }: { s: GameState }) {
  return (
    <main className="world after">
      <Dungeon />
      <TopBar s={s} />
      <section className="settlement">
        {s.phase === 'reward' ? (
          <Rewards s={s} />
        ) : s.phase === 'campfire' ? (
          <Campfire s={s} />
        ) : (
          <Summary s={s} />
        )}
      </section>
    </main>
  )
}
export default function App() {
  const { run, overlay, forging } = useGameStore()
  // Only wait for actual impacts. Revealing the next turn sooner would skip damage frames.
  const [finished, setFinished] = useState<GameState | null>(null)
  const impacts =
    run && run.phase !== 'combat' ? sequence(run.events).filter((c) => c.event.kind === 'damage') : []
  const delay = Math.max(
    run && run.phase !== 'combat' ? bossHold(run) : 0,
    impacts.length ? Math.max(...impacts.map((c) => c.delay)) + (run?.feedback ? 160 : 390) : 0,
  )
  const resolving =
    !!run &&
    delay > 0 &&
    finished !== run &&
    typeof window !== 'undefined' &&
    !window.matchMedia('(prefers-reduced-motion: reduce)').matches
  useEffect(() => {
    if (!resolving) {
      if (!delay) setFinished(null)
      return
    }
    const timer = window.setTimeout(() => setFinished(run), delay)
    return () => window.clearTimeout(timer)
  }, [run, delay, resolving])
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      const { run, overlay, send, show } = useGameStore.getState()
      if (e.repeat || e.isComposing || e.altKey || e.ctrlKey || e.metaKey || overlay) return
      if (e.target instanceof HTMLAnchorElement && e.key === 'Enter') return
      if (run?.phase === 'combat' && /^[1-4]$/.test(e.key)) {
        e.preventDefault()
        send({ type: 'answer', index: Number(e.key) - 1 })
      }
      if (run?.phase === 'answer_feedback' && (e.key === 'Enter' || e.key === ' ')) {
        e.preventDefault()
        if (!resolving) send({ type: 'advance' })
      }
      if (run && e.key === 'Escape') {
        e.preventDefault()
        show('leave')
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [resolving])
  return (
    <>
      {!run ? (
        forging ? (
          <ResumeForgeScreen />
        ) : (
          <TitleScreen />
        )
      ) : resolving || run.phase === 'combat' || run.phase === 'answer_feedback' ? (
        <CombatScreen s={run} resolving={resolving} />
      ) : (
        <AfterBattle s={run} />
      )}
      {!!overlay && <OverlayView />}
    </>
  )
}
