import { getFloor } from '../data/enemies'
import { option } from '../engine/notes'
import type { GameState } from '../engine/types'
import { useGameStore } from '../store/useGameStore'
import { Art } from './Art'
import { Hero } from './Hero'
import { ResumeExport } from './MistakeBook'
import { Code } from './QuestionPanel'
import './letters.css'

const rounds = [
  { id: 'first_round', title: '一面', steps: 5 },
  { id: 'second_round', title: '二面', steps: 5 },
  { id: 'hr_round', title: 'HR 面', steps: 3 },
] as const

// An irregular wax edge, tails and an impression of the guild tower.
function GuildSeal() {
  return (
    <svg viewBox="0 0 116 142" className="guild-seal" aria-hidden="true" strokeLinejoin="round">
      <g stroke="#44170e" strokeWidth="3" fill="#86231b">
        <path d="M28 64 10 132 29 120 41 139 54 70ZM65 70 77 137 90 116 109 128 88 55Z" />
        <path
          d="M30 86 20 120M41 90 38 117M75 90 80 116M86 85 101 119"
          fill="none"
          stroke="#d39348"
          strokeWidth="2"
        />
        <path d="M8 54Q3 44 13 34Q10 24 25 20Q30 7 39 10Q48 0 64 6Q73 2 83 13Q101 13 103 32Q114 38 108 54Q119 67 103 77Q104 92 91 93Q83 106 73 101Q55 113 40 102Q26 106 20 92Q7 90 10 74Q0 65 8 54Z" />
        <circle cx="58" cy="55" r="42" stroke="#bd4a25" strokeWidth="5" />
        <circle cx="58" cy="55" r="37" stroke="#531311" strokeWidth="4" />
        <circle cx="58" cy="55" r="32" stroke="#d38442" fill="#711610" strokeDasharray="1 5" />
        <path
          d="M38 73 45 69 48 46 42 41 42 32 50 32 50 37 55 37 55 30 62 30 62 37 67 37 67 32 74 32 74 41 68 46 71 69 78 73ZM54 72V60Q58 53 62 60V72"
          fill="#e8af52"
          fillRule="evenodd"
        />
        <path
          d="M47 48H68M33 57 37 54 40 57 37 60ZM76 56 79 53 82 56 79 59Z"
          fill="#e8af52"
          stroke="#a44320"
          strokeWidth="2"
        />
        <path d="M14 43Q18 29 32 19M36 16Q50 8 67 12" stroke="#ee9857" strokeWidth="2" fill="none" />
      </g>
    </svg>
  )
}

function LastMistake({ s }: { s: GameState }) {
  if (!s.lastError)
    return (
      <p className="letter-note">
        本轮没有答错题目。心态已耗尽，下次请留意诅咒、反伤和回合结束时的损耗。
      </p>
    )

  const { question, selected } = s.lastError
  return (
    <section className="letter-review">
      <h2>
        <Art id="feather" size={23} /> 本轮失误复盘 · 最后一道错题
      </h2>
      <p>
        <strong>{question.prompt}</strong>
      </p>
      {question.codeSnippet && <Code text={question.codeSnippet} />}
      <p className="letter-missed">
        <b>你的选择</b>
        {option(question, selected)}
      </p>
      <p>
        <b>参考答案</b>
        {option(question, question.answerIndex)}
      </p>
      <p>
        <b>解析</b>
        {question.explanation}
      </p>
    </section>
  )
}

interface LetterProps {
  s: GameState
  retry?: () => void
  exit: () => void
}

export function Letters({ s, retry, exit }: LetterProps) {
  const show = useGameStore((store) => store.show)
  const won = s.phase === 'victory'
  const current = rounds.findIndex((r) => r.id === s.stage)
  const round = rounds[current].title
  const canRetry = !won && current > 0 && retry
  const mode = s.adventure
    ? '简历深挖 · ' + (s.adventure.source === 'ai' ? 'AI 面试官' : '离线面试官')
    : '普通试炼'
  const record = [
    ['答对题数', s.correct + '/' + s.answered],
    ['命中率', Math.round((s.correct * 100) / Math.max(1, s.answered)) + '%'],
    ['最高连击', s.bestCombo],
    ['本局错题', s.mistakes.length],
    ['薪资筹码', s.coins],
  ] as const

  return (
    <section className={'letter-page' + (won ? ' accepted' : '')} aria-labelledby="letter-result">
      <div className="letter-folio">
        <div className="letter-sheet">
          <article>
            <header className="letter-masthead">
              <div className="letter-portrait">
                <Hero gender={s.gender} />
              </div>
              <div>
                <span lang="en">{won ? 'Offer Letter' : 'Bagu Spire'}</span>
                <h1 id="letter-result">{won ? '录用通知书' : '大厂感谢信'}</h1>
                <strong>
                  {won
                    ? '三轮通过 · 登顶尖塔'
                    : '遗憾通知书 · 止步' + (s.stage === 'hr_round' ? ' ' : '') + round}
                </strong>
              </div>
              <GuildSeal />
            </header>
            <div className="letter-prose">
              <p>尊敬的勇者{s.gender === 'female' ? '女士' : '先生'}，您好！</p>
              {won ? (
                <p>
                  恭喜您通过全部面试。我们诚邀您加入尖塔科技研发部，担任 <strong>Java 后端工程师</strong>
                  。您的工位已备好，期待与您并肩迎接下一场大促。
                </p>
              ) : (
                <p>
                  感谢您抽出时间参加本次面试。很遗憾，您未能通过
                  <strong>「{getFloor(s).enemyName}」</strong>的考核。
                  随信附上面试记录，期待下次与您相见。
                </p>
              )}
              <p className="letter-signature">尖塔科技 · 招聘委员会</p>
            </div>
            <ol className="letter-rounds" aria-label="本局阶段进度">
              {rounds.map(({ id, title, steps }, i) => {
                const passed = won || i < current
                return (
                  <li key={id} className={passed ? 'signed' : i === current ? 'stopped' : ''}>
                    <b>{title}</b>
                    {passed
                      ? '已通过'
                      : i === current
                        ? '第 ' + s.step + ' / ' + steps + ' 步'
                        : '未到达'}
                  </li>
                )
              })}
            </ol>
            <p className="letter-mode">
              {mode} <strong>{s.retried ? '复试重考' : '正式挑战'}</strong>
            </p>
            <dl className="letter-record">
              {record.map(([title, value]) => (
                <div key={title}>
                  <dt>{title}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
            {!won && <LastMistake s={s} />}
          </article>
        </div>
        <div className="letter-actions">
          <button className="brass" onClick={() => show('book')}>
            <Art id="book" size={23} /> 错题复盘
          </button>
          {s.adventure && <ResumeExport />}
          <button className={canRetry ? 'brass' : 'royal'} onClick={exit}>
            {won ? '收下录用函，返回大厅' : '体面退场，重新投递'}
          </button>
          {canRetry && (
            <button className="royal" onClick={canRetry}>
              读取阶段存档 · 从【{round}】起点重新复试
            </button>
          )}
        </div>
        {canRetry && (
          <p className="letter-retry">复试会还原本轮开始时的进度，历史错题保留，战绩标记为「复试重考」。</p>
        )}
      </div>
    </section>
  )
}