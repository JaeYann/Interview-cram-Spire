import { useEffect, useRef, useState } from 'react'
import { Check, Copy, Download, X } from 'lucide-react'
import { type Entry, entriesFor, markdown, option, resumeNotes, sourceName, stamp } from '../engine/notes'
import { useGameStore } from '../store/useGameStore'
import type { Domain } from '../types/game'
import { accent, domains, names } from '../ui'
import { Art } from './Art'
import { CourseLink } from './CourseLink'
import { Code } from './QuestionPanel'
import '../book.css'

type Filter = Domain | 'all' | 'hr'
const filters: Filter[] = ['all', ...domains, 'hr']
const label = (domain: Filter) => (domain === 'all' ? '全部' : domain === 'hr' ? 'HR' : names[domain])
function downloadFile(notes: string, name: string) {
  const url = URL.createObjectURL(new Blob([notes], { type: 'text/markdown;charset=utf-8' }))
  const link = document.createElement('a')
  link.href = url
  link.download = name + '.md'
  link.click()
  window.setTimeout(() => URL.revokeObjectURL(url), 15000)
}
export function ResumeExport() {
  const history = useGameStore((g) => g.history)
  if (!history.some((m) => m.mode === 'resume')) return null
  return (
    <button
      className="brass"
      onClick={() => downloadFile(resumeNotes(history), '八股尖塔-简历专属高频查漏补缺')}
    >
      导出简历高频笔记
    </button>
  )
}
function ExportNotes({ rows, title }: { rows: Entry[]; title: string }) {
  const [status, setStatus] = useState<'idle' | 'copied' | 'manual' | 'download'>('idle')
  const field = useRef<HTMLTextAreaElement>(null)
  const notes = markdown(rows, title)

  useEffect(() => {
    if (status === 'manual') {
      field.current?.focus()
      field.current?.select()
      field.current?.scrollIntoView({ block: 'nearest' })
    }
  }, [status])

  async function copy() {
    if (!rows.length) return
    try {
      await navigator.clipboard.writeText(notes)
      setStatus('copied')
    } catch {
      // A modal makes the rest of the document inert. Select inside the book.
      const current = document.activeElement
      const text = field.current
      if (!text) return
      text.focus({ preventScroll: true })
      text.select()
      text.setSelectionRange(0, text.value.length)
      try {
        if (document.execCommand('copy')) {
          setStatus('copied')
          if (current instanceof HTMLElement) current.focus({ preventScroll: true })
          return
        }
      } catch {
        /* The selected text stays available for manual copying. */
      }
      setStatus('manual')
    }
  }

  function download() {
    if (!rows.length) return
    downloadFile(notes, '八股尖塔-错题复盘-' + title.replaceAll(' · ', '-'))
    setStatus('download')
  }

  return (
    <footer className="review-export">
      <p role="status">
        {status === 'copied'
          ? `已复制 ${rows.length} 道错题的 Markdown 笔记`
          : status === 'download'
            ? '已生成 Markdown 文件'
            : status === 'manual'
              ? '浏览器限制了自动复制，请复制下方选中的笔记。'
              : rows.length > 0
                ? `导出当前筛选的 ${rows.length} 道错题`
                : ''}
      </p>
      <textarea
        ref={field}
        readOnly
        value={notes}
        aria-label="Markdown 复盘笔记"
        className={status === 'manual' ? 'review-manual' : 'sr-only'}
        tabIndex={status === 'manual' ? 0 : -1}
        onFocus={(event) => event.currentTarget.select()}
      />
      <div>
        <button className="brass" disabled={!rows.length} onClick={copy}>
          {status === 'copied' ? <Check size={18} /> : <Copy size={17} />}复制 Markdown
        </button>
        <button className="brass" disabled={!rows.length} onClick={download}>
          <Download size={18} />
          下载 .md
        </button>
      </div>
    </footer>
  )
}

function ReviewEntry({ entry }: { entry: Entry }) {
  const { question: q, at, selected, floor } = entry
  return (
    <article className="review-entry" style={accent(q.domain)}>
      <div className="review-meta">
        <strong>{q.id.startsWith('hr-') ? 'HR' : names[q.domain]}</strong>
        <i>
          {sourceName(entry)} · 错 {entry.count ?? 1} 次
        </i>
        <span>第 {floor} 层</span>
        <time>{stamp(at)}</time>
      </div>
      <h3>{q.prompt}</h3>
      {q.codeSnippet && <Code text={q.codeSnippet} />}
      <p className="missed">
        <b>
          <X size={16} />
          你的选择
        </b>
        <span>{option(q, selected)}</span>
      </p>
      <p className="expected">
        <b>
          <Check size={16} />
          正确答案
        </b>
        <span>{option(q, q.answerIndex)}</span>
      </p>
      <p className="reason">
        <b>
          <Art id="feather" size={18} />
          解析
        </b>
        {q.explanation}
      </p>
      {q.coursePart && <CourseLink part={q.coursePart} />}
    </article>
  )
}

export function MistakeBook() {
  const { run, history } = useGameStore()
  const [inRun, setInRun] = useState(!!run)
  const [filter, setFilter] = useState<Filter>('all')
  const [mode, setMode] = useState<'all' | 'classic' | 'resume'>(
    run ? (run.adventure ? 'resume' : 'classic') : 'all',
  )
  const source = inRun && run ? run.mistakes : history
  const entries = entriesFor(
    source.filter((m) => inRun || mode === 'all' || (m.mode ?? 'classic') === mode),
  )
  const matching = (domain: Filter) =>
    domain === 'all'
      ? entries
      : entries.filter((e) => (e.question.id.startsWith('hr-') ? 'hr' : e.question.domain) === domain)
  const rows = matching(filter)
  const title = `${inRun ? '本局' : mode === 'resume' ? '简历深挖' : mode === 'classic' ? '普通试炼' : '全部历史'} · ${label(filter)}`

  return (
    <section className="mistake-book">
      <h2>
        <Art id="book" size={34} />
        错题本
      </h2>
      {run && (
        <div className="review-scope" role="group" aria-label="记录范围">
          <button aria-pressed={inRun} onClick={() => setInRun(true)}>
            本局错题
          </button>
          <button aria-pressed={!inRun} onClick={() => setInRun(false)}>
            全部历史
          </button>
        </div>
      )}
      <div className="review-mode">
        {!(inRun && run) &&
          (['all', 'classic', 'resume'] as const).map((m) => (
            <button
              key={m}
              aria-pressed={mode === m}
              onClick={() => {
                setMode(m)
                setFilter('all')
              }}
            >
              {{ all: '全部模式', classic: '普通试炼', resume: '简历深挖' }[m]}
            </button>
          ))}
        {(inRun ? !!run?.adventure : mode !== 'classic') && <ResumeExport />}
      </div>
      <div className="review-filters" role="group" aria-label="按模块筛选">
        {filters.map((domain) => (
          <button
            key={domain}
            aria-pressed={filter === domain}
            onClick={() => setFilter(domain)}
            style={accent(domain === 'all' || domain === 'hr' ? 'general' : domain)}
          >
            {label(domain)} <small>{matching(domain).length}</small>
          </button>
        ))}
      </div>
      <div
        className="review-pages"
        tabIndex={0}
        role="region"
        aria-label={title + '错题，按时间倒序'}
        key={title}
      >
        {rows.length > 0 ? (
          rows.map((entry, i) => (
            <ReviewEntry key={`${entry.at}-${entry.questionId}-${i}`} entry={entry} />
          ))
        ) : (
          <div className="review-empty">
            <Art id="feather" size={46} />
            <strong>{filter !== 'all' ? label(filter) : inRun ? '本局' : '历史记录中'}暂无错题</strong>
            <p>
              {entries.length
                ? '切换模块可查看其他错题。'
                : inRun
                  ? '答错的题目会记录在这里。'
                  : '开始面试后，可在这里回顾答错的题目。'}
            </p>
          </div>
        )}
      </div>
      <ExportNotes key={title} rows={rows} title={title} />
    </section>
  )
}
