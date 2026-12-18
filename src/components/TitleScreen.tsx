import { CharacterSelect } from './CharacterSelect'
import { stageNames } from '../engine/mapGenerator'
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
  const { show, sound } = useGameStore()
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
      <button onClick={() => show('audio')} aria-label="音乐与音效" title="音乐与音效">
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
        <span>{resume ? '按项目定制追问' : '黑马 2023 · 80 题'}</span>
        <span className="record">最高 {best} / 13 步</span>
        <b>选择角色</b>
      </span>
    </button>
  )
}
export function TitleScreen() {
  const [mode, setMode] = useState<'classic' | 'resume' | null>(null)
  const [replace, confirmReplace] = useState(false)
  const [moves, setMoves] = useState(false)
  const { best, resumeBest, preferred, pick, start, forge, save, resume, gender, choose, show } =
    useGameStore()
  if (moves) return <MoveBook close={() => setMoves(false)} />
  return (
    <main className={'world title-screen ' + (mode ? 'choosing' : 'contracts-open')}>
      <Dungeon />
      <header className="ironbar home-bar">
        <button className="flex items-center gap-2" onClick={() => show('records')} aria-label="面试战绩">
          <Art id="crown" size={32} />
          硬核战绩 <b className="num">{Math.max(best, resumeBest)}</b> / 13
        </button>
        <Tools openMoves={() => setMoves(true)} />
      </header>
      <div className="title-actor title-hero">
        <Hero gender={save?.data.gender ?? gender} />
      </div>
      <div className="title-actor title-beast">
        <Monster floor={3} />
      </div>
      <section className="title-menu">
        {!mode && (
          <div className="title-logo">
            <h1>八股尖塔</h1>
            <Flourish>
              <span>BAGU SPIRE</span>
            </Flourish>
            <p>Java 后端面试 · 三轮试炼</p>
          </div>
        )}
        {!mode ? (
          <>
            {save && (
              <button className="continue-run brass" onClick={resume}>
                <Art id="scroll" size={36} />
                <span>
                  继续当前面试进度
                  <small>
                    {save.data.adventure ? '简历深挖' : '普通试炼'} ·{' '}
                    {stageNames[save.data.stage].split(' · ')[0]} ·{' '}
                    {['victory', 'defeat'].includes(save.data.phase)
                      ? '查看信件'
                      : save.data.step
                        ? '第 ' + save.data.step + ' 步'
                        : '起点'}
                    {save.data.retried ? ' · 复试重考' : ''}
                  </small>
                </span>
              </button>
            )}
            <div className="contracts">
              <Contract best={best} choose={() => setMode('classic')} />
              <Contract resume best={resumeBest} choose={() => setMode('resume')} />
            </div>
          </>
        ) : (
          <>
            <div className="role-heading">
              <Flourish>{mode === 'resume' ? '简历深挖' : '经典试炼'}</Flourish>
              <h1>选择求职者</h1>
            </div>
            <CharacterSelect gender={gender} choose={choose} />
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
              <p>技术面打出「引导话题」可换为 {names[preferred]} 题目</p>
            </div>
            <div className="begin-classic">
              {save && replace && (
                <p className="confirm-note">开始新面试会替换当前进度及阶段存档，保留历史错题与战绩。</p>
              )}
              <button
                className="royal start"
                onClick={() =>
                  save && !replace ? confirmReplace(true) : mode === 'resume' ? forge() : start()
                }
              >
                <span>
                  {save && replace ? '确认新开一局' : mode === 'resume' ? '导入简历' : '开始面试'}
                </span>
              </button>
              <button
                className="reselect"
                onClick={() => {
                  setMode(null)
                  confirmReplace(false)
                }}
              >
                重新选择模式
              </button>
            </div>
          </>
        )}
      </section>
    </main>
  )
}