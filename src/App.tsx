import { MapScreen } from './components/MapScreen'
import { Waystation } from './components/Waystation'
import { Letters } from './components/Letters'
import { SoundSettings } from './components/SoundSettings'
import { stageNames } from './engine/mapGenerator'
import { useSoundtrack } from './audio/player'
import { courseUrl, courseName } from './data/course'
import { bossHold } from './components/bossCue'
import { sequence } from './components/VfxLayer'
import { useEffect, useRef, useState } from 'react'
import { X } from 'lucide-react'
import { useGameStore } from './store/useGameStore'
import type { GameState } from './engine/types'
import { TitleScreen } from './components/TitleScreen'
import { ResumeForgeScreen } from './components/ResumeForgeScreen'
import { CombatScreen, TopBar } from './components/CombatScreen'
import { MistakeBook } from './components/MistakeBook'
import { Art, Flourish, relicMarks } from './components/Art'
import { Dungeon } from './components/Dungeon'
import { CardFace } from './components/HandBar'
import { cards } from './data/cards'
import { relics } from './data/relics'
import { getFloor } from './data/enemies'
import { domains, names, rules } from './ui'

function OverlayView() {
  const { run: s, overlay, show, home, records, finish } = useGameStore()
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
        {overlay === 'audio' && <SoundSettings />}
        {overlay === 'records' && (
          <div className="archives">
            <h2>面试战绩</h2>
            <p>只用首次挑战的进度计算硬核最高纪录。结算离场后在此留档。</p>
            {!records.length && <p>还没有归档的面试。</p>}
            {records.map((r, i) => (
              <div className="result-row" key={i}>
                <b>
                  {r.won ? '获得 Offer' : '止步' + stageNames[r.stage].split(' · ')[0]} · {r.completed} /
                  13
                </b>
                <span>
                  {r.retried ? '复试重考' : '正式硬核'} · {r.resume ? '简历深挖' : '普通试炼'} ·{' '}
                  {r.gender === 'male' ? '男' : '女'}求职者
                </span>
                <small>
                  {new Date(r.at).toLocaleDateString('zh-CN')}　答对 {r.correct}/{r.answered}　筹码{' '}
                  {r.coins}
                </small>
              </div>
            ))}
          </div>
        )}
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
              一面考 Redis 与 MySQL，二面深挖 JVM 与 JUC，HR
              面考察沟通和谈薪。前两轮各走四步再挑战首领，终面走两步再挑战 HR
              谈薪官。打破心理防线即可获得录用通知书。 擅长领域决定技术面「引导话题」的换题方向，HR
              面只会更换情景题。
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
            {s?.encounter && (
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
              沿墨线选择红圈中的节点。普通战斗、精英和首领分别掉落 25、50、70
              枚薪资筹码。精英必掉遗物。茶水间可恢复 30%
              心态或移除一张基础牌或诅咒。驿站可购买卡牌、遗物或净化诅咒。HR 面每次答偏还会失去最多 10
              枚筹码。
            </p>
            <h3>断点与复试</h3>
            <p>
              本机自动保存进度，刷新后在首页继续。通过前两轮首领并领取奖励后，保存下一轮的起点。失败后可读取本轮起点复试，计入复试战绩，历史错题保留。打开手记或声音设置会暂停答题计时。
            </p>
          </div>
        )}
        {overlay === 'leave' && (
          <div className="text-center">
            <h2>返回大厅？</h2>
            <p>
              {s?.phase === 'defeat' || s?.phase === 'victory'
                ? '本局将归档并清除断点，无法再次复试。'
                : '保留当前进度，稍后可从首页继续面试。'}
            </p>
            <div className="actions">
              <button className="brass" onClick={close}>
                留在这里
              </button>
              <button
                className="royal"
                onClick={s?.phase === 'victory' || s?.phase === 'defeat' ? finish : home}
              >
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
        {s && (overlay === 'draw' || overlay === 'discard' || overlay === 'deck') && (
          <>
            <h2>{overlay === 'deck' ? '面试牌组' : overlay === 'draw' ? '抽牌堆' : '弃牌堆'}</h2>
            <p className="text-center">
              {overlay === 'deck'
                ? '共 ' +
                  s.deck.length +
                  ' 张 · 诅咒 ' +
                  s.deck.filter((c) => cards[c.cardId].isCurse).length +
                  ' 张'
                : overlay === 'draw'
                  ? '牌张按名称排列，实际抽取顺序隐藏。'
                  : '抽牌堆用尽时，弃牌会重新洗入抽牌堆。'}
            </p>
            {Array.from(overlay === 'deck' ? s.deck : overlay === 'draw' ? s.drawPile : s.discardPile)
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
      <h1>
        {getFloor(s).tier === 'boss'
          ? s.stage === 'first_round'
            ? '一面通过'
            : '二面通过'
          : getFloor(s).tier === 'elite'
            ? '击败精英面试官'
            : '面试过关'}
      </h1>
      <Flourish>筹码 +{s.lastDrop} · 领取一份奖励</Flourish>
      <div className="rewards">
        {s.rewards.map((r, i) => (
          <button key={r.id} className="reward" onClick={() => send({ type: 'reward', index: i })}>
            {r.type === 'keepsake' ? (
              <div className="relic-reward">
                <Art id="crown" size={68} />
                <h3>遗物 · 金印</h3>
                <p>立即消耗，心态和上限 +6</p>
              </div>
            ) : r.type === 'card' ? (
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
      <p>
        {getFloor(s).tier === 'boss' ? '领取后开启下一轮，自动写入阶段存档' : '领取后返回地图继续选路'}
      </p>
    </>
  )
}
function AfterBattle({ s }: { s: GameState }) {
  const { send, retry, finish, checkpoint } = useGameStore()
  return (
    <main className="world after">
      <Dungeon />
      <TopBar s={s} />
      {s.phase === 'map' ? (
        <MapScreen s={s} visit={(id) => send({ type: 'visit', id })} />
      ) : s.phase === 'victory' || s.phase === 'defeat' ? (
        <Letters s={s} retry={checkpoint?.stage === s.stage ? retry : undefined} exit={finish} />
      ) : s.phase === 'reward' ? (
        <section className="settlement">
          <Rewards s={s} />
        </section>
      ) : (
        <Waystation s={s} />
      )}
    </main>
  )
}
export default function App() {
  useSoundtrack()
  const [failed, warn] = useState(false)
  useEffect(() => {
    const error = () => warn(true)
    // Freeze the elapsed part of a timed card even if the page is closed mid-question.
    const flush = () => {
      if (useGameStore.getState().run) useGameStore.setState({})
    }
    window.addEventListener('bagu-save-failed', error)
    window.addEventListener('pagehide', flush)
    return () => {
      window.removeEventListener('bagu-save-failed', error)
      window.removeEventListener('pagehide', flush)
    }
  }, [])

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
      {failed && (
        <div role="alert" className="save-alert">
          浏览器未能保存进度，关闭前请检查本机存储空间。
        </div>
      )}
    </>
  )
}
