import { useEffect, useState } from 'react'
import { useGameStore } from '../store/useGameStore'
import type { GameState } from '../engine/types'
import { getFloor } from '../data/enemies'
import { accent, letters, names } from '../ui'
import { CourseLink } from './CourseLink'
import { ScrollBack } from './Art'
export function Code({ text }: { text: string }) {
  return (
    <pre className="inscription">
      <code>
        {text
          .split(
            /(\b(?:SELECT|ORDER|FROM|WHERE|BY|ON|GROUP|AND|OR|UPDATE|IN|EXPLAIN|INDEX|LIMIT|TABLE|CREATE|INSERT|INTO|LIKE|int|boolean|return|void|if|new|static|class|final|volatile|synchronized|var|public|private|for|long|null|true|false|\d+)\b|'[^'\n]*')/g,
          )
          .map((v, i) => (i % 2 ? <em key={i}>{v}</em> : v))}
      </code>
    </pre>
  )
}
function Timer({ s }: { s: GameState }) {
  const pausedAt = useGameStore((g) => g.pausedAt),
    send = useGameStore((g) => g.send)
  const [now, setNow] = useState(Date.now)
  const { domain } = getFloor(s),
    gamble = s.gambleStartedAt !== null
  const duration = gamble ? 6000 : domain === 'mysql' ? 15000 : 10000
  const left = Math.max(
    0,
    Math.min(duration, duration - ((pausedAt ?? now) - (s.gambleStartedAt ?? s.startedAt))),
  )
  const safe = s.isolated || s.relics.includes('fair_lock')
  const timed = gamble || (s.stage !== 'hr_round' && (domain === 'mysql' || domain === 'juc'))
  useEffect(() => {
    if (!timed || pausedAt !== null || s.phase !== 'combat') return
    const update = () => {
      const t = Date.now()
      setNow(t)
      if (s.gambleStartedAt !== null && t - s.gambleStartedAt >= 6000) send({ type: 'answer', index: -1 })
    }
    update()
    const timer = window.setInterval(update, 100)
    return () => clearInterval(timer)
  }, [s, timed, pausedAt, send])
  if (!timed || s.feedback) return null
  const label = gamble
    ? '背水 ×2.2'
    : domain === 'mysql'
      ? safe
        ? '免疫超时'
        : left
          ? '慢查询'
          : '全表扫描 ×0.5'
      : left
        ? '并发 ×1.35'
        : '常规伤害'
  return (
    <div className="timer">
      {label} {left > 0 && Math.ceil(left / 1000) + 's'}
      <span>
        <i style={{ width: (left / duration) * 100 + '%' }} />
      </span>
    </div>
  )
}
export function QuestionPanel({ s, resolving }: { s: GameState; resolving: boolean }) {
  const send = useGameStore((g) => g.send)
  const q = s.question,
    f = s.feedback
  const hits = s.events.filter(
    (e) => e.kind === 'damage' && e.target === (f?.correct ? 'enemy' : 'player'),
  )
  const blocked = hits.reduce((sum, e) => sum + e.blocked, 0)
  const lost = hits.reduce((sum, e) => sum + e.hpBefore - e.hpAfter, 0)
  const hr = s.stage === 'hr_round'
  const summary = f?.correct
    ? (hr ? '心理防线 −' : '敌方生命 −') + lost
    : '心态 −' + lost + (hr ? ' · ' + (f?.effects.find((t) => t.startsWith('薪资筹码')) ?? '') : '')
  return (
    <section
      className={'question-scroll ' + (q.codeSnippet ? 'has-code ' : '') + (f ? 'feedback' : '')}
      style={accent(q.domain)}
    >
      <ScrollBack />
      <div className="grain" />
      <div className="writing" key={q.id}>
        <header className="qhead">
          <span className="seal">{hr ? 'HR 谈薪' : names[q.domain]}</span>
          <span aria-label={q.difficulty + '星'} className="difficulty">
            {'★'.repeat(q.difficulty)}
            {'☆'.repeat(3 - q.difficulty)}
          </span>
          <b>{s.isFollowUp ? '连环追问' : '第 ' + s.turn + ' 回合'}</b>
          {q.coursePart && f && <CourseLink part={q.coursePart} />}
          <Timer s={s} />
          {!f && s.hintVisible && <span className="hint">提示 · {q.hint}</span>}
        </header>
        {s.adventure && !hr && (
          <div className="source-mark" title={q.resumeTags?.join(' / ')}>
            {q.resumeTags?.length
              ? '[简历命中 · ' +
                q.resumeTags.slice(0, 3).join(' / ') +
                (q.resumeTags.length > 3 ? ' 等' : '') +
                ']'
              : s.adventure.source === 'ai'
                ? '[简历深挖 · 项目追问]'
                : '[简历深挖 · 延伸考点]'}
          </div>
        )}
        <h2>{q.prompt}</h2>
        {q.codeSnippet && <Code text={q.codeSnippet} />}
        <div className="options">
          {q.options.map((opt, i) => {
            const crossed = s.eliminated.includes(i),
              picked = f?.selected === i,
              correct = i === q.answerIndex
            if (f && !correct && !picked) return null
            return (
              <button
                key={i}
                className={'option ' + (crossed ? 'crossed' : f ? (correct ? 'right' : 'wrong') : '')}
                disabled={crossed || s.phase !== 'combat'}
                onClick={() => send({ type: 'answer', index: i })}
                aria-keyshortcuts={String(i + 1)}
              >
                <span className="letter">{letters[i]}</span>
                <span>{opt}</span>
                <span className="option-end">{crossed ? '×' : f ? (correct ? '✓' : '✕') : i + 1}</span>
              </button>
            )
          })}
        </div>
        {f && (
          <div className="insight" aria-live="polite">
            <h3 className={f.correct ? 'good' : 'bad'}>
              {f.correct
                ? hr
                  ? '应对得当'
                  : '回答正确'
                : f.selected === -1
                  ? '背水超时'
                  : hr
                    ? '回答偏题'
                    : '回答错误'}{' '}
              · {summary}
              {blocked > 0 && ' · 格挡 ' + blocked}
              {f.correct && f.taken > 0 && ' · 反伤 ' + f.taken}
            </h3>
            <p>{q.explanation}</p>
            <button className="royal" disabled={resolving} onClick={() => send({ type: 'advance' })}>
              继续 <kbd>Space</kbd>
            </button>
          </div>
        )}
      </div>
    </section>
  )
}
