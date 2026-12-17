import { useState } from 'react'
import { Volume2, VolumeX, CircleHelp } from 'lucide-react'
import { useGameStore } from '../store/useGameStore'
import { domains, names, accent } from '../ui'
import { Art, Flourish, Sigil } from './Art'
import { Hero } from './Hero'
import { Monster } from './Monster'
import { Dungeon } from './Dungeon'
import { MoveBook } from './MoveBook'
export function Tools({ game = false, openMoves }: { game?: boolean; openMoves?: () => void }) {
  const { show, sound, mute } = useGameStore()
  return (
    <div className="tools">
      {openMoves && (
        <button onClick={openMoves} aria-label="招式图鉴" title="招式图鉴">
          <Art id="sword" size={27} />
          <span>招式图鉴</span>
        </button>
      )}
      <button onClick={() => show('book')} aria-label={game ? '本局错题本' : '错题本'}>
        <Art id="book" size={29} />
        <span>{game ? '本局错题' : '错题本'}</span>
      </button>
      <button onClick={() => show('help')} aria-label="玩法说明">
        <CircleHelp size={21} strokeWidth={2.4} />
        {!game && <span>玩法说明</span>}
      </button>
      <button
        onClick={mute}
        aria-label={sound ? '关闭音效' : '开启音效'}
        title={sound ? '关闭音效' : '开启音效'}
      >
        {sound ? <Volume2 size={22} /> : <VolumeX size={22} />}
      </button>
    </div>
  )
}
function Contract({ resume, best, choose }: { resume?: boolean; best: number; choose: () => void }) {
  return (
    <button className={'contract ' + (resume ? 'cv' : '')} onClick={choose}>
      <span className="roller" />
      <span className="roller bottom" />
      <span className="wax">
        <Art id={resume ? 'feather' : 'tower'} size={47} />
      </span>
      <span className="contract-body">
        <small>{resume ? '自定义简历模式' : '普通模式'}</small>
        <strong>{resume ? '简历深挖拷打' : '经典八股试炼'}</strong>
        <span>{resume ? '按项目定制追问' : '黑马 2023 · 80 道题'}</span>
        <span className="record">最高 {best} / 12 层</span>
        <b>{resume ? '导入简历' : '选择领域'}</b>
      </span>
    </button>
  )
}
export function TitleScreen() {
  const [classic, setClassic] = useState(false)
  const [moves, setMoves] = useState(false)
  const { best, resumeBest, preferred, pick, start, forge } = useGameStore()
  if (moves) return <MoveBook close={() => setMoves(false)} />
  return (
    <main className={'world title-screen ' + (classic ? 'choosing' : 'contracts-open')}>
      <Dungeon />
      <header className="ironbar home-bar">
        <div className="flex items-center gap-2">
          <Art id="crown" size={32} />
          最佳战绩 <b className="num">{Math.max(best, resumeBest)}</b> / 12 层
        </div>
        <Tools openMoves={() => setMoves(true)} />
      </header>
      <div className="title-actor title-hero">
        <Hero />
      </div>
      <div className="title-actor title-beast">
        <Monster floor={3} />
      </div>
      <section className="title-menu">
        <div className="title-logo">
          <h1>八股尖塔</h1>
          <Flourish>
            <span>BAGU SPIRE</span>
          </Flourish>
          <p>Java 后端面试 · 卡牌爬塔</p>
        </div>
        {!classic ? (
          <div className="contracts">
            <Contract best={best} choose={() => setClassic(true)} />
            <Contract resume best={resumeBest} choose={forge} />
          </div>
        ) : (
          <>
            <div className="domain-choice">
              <h2>选择擅长领域</h2>
              <div role="group" aria-label="擅长领域" className="crests">
                {domains.map((d) => (
                  <button
                    key={d}
                    onClick={() => pick(d)}
                    style={accent(d)}
                    aria-pressed={preferred === d}
                  >
                    <Sigil domain={d} />
                    <span>{names[d]}</span>
                    {preferred === d && <i>✓</i>}
                  </button>
                ))}
              </div>
              <p>打出「引导话题」可换为 {names[preferred]} 题目</p>
            </div>
            <div className="begin-classic">
              <button className="royal start" onClick={() => start()}>
                <span>开始面试</span>
              </button>
              <button className="reselect" onClick={() => setClassic(false)}>
                重新选择模式
              </button>
            </div>
          </>
        )}
      </section>
    </main>
  )
}
