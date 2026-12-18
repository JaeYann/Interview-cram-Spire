import { questionById, originalQuestions } from '../data/questions'
import { courseName, reviewUrl } from '../data/course'
import type { Mistake } from './types'
import type { Question } from '../types/game'
import { letters, names } from '../ui'

const originalById = new Map(originalQuestions.map((q) => [q.id, q]))
export type Entry = Mistake & { question: Question }
export const option = (q: Question, index: number) =>
  index < 0 ? '背水一战超时，未作答' : `${letters[index]}. ${q.options[index]}`
export const stamp = (time: number) =>
  new Date(time).toLocaleString('zh-CN', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  })

export function sourceName(item: Mistake) {
  return item.mode === 'resume' ? '简历深挖' : '普通试炼'
}
export function entriesFor(mistakes: Mistake[]): Entry[] {
  return mistakes
    .flatMap((m) => {
      const question = m.question ?? questionById.get(m.questionId) ?? originalById.get(m.questionId)
      return question ? [{ ...m, question }] : []
    })
    .sort((a, b) => b.at - a.at)
}

export function resumeNotes(history: Mistake[]): string {
  const rows = entriesFor(history.filter((m) => m.mode === 'resume')).sort(
    (a, b) => (b.count ?? 1) - (a.count ?? 1),
  )
  if (!rows.length) return ''
  const tags = new Map<string, number>()
  for (const { question: q, count } of rows)
    for (const t of q.resumeTags?.length ? q.resumeTags : q.tags)
      tags.set(t, (tags.get(t) ?? 0) + (count ?? 1))
  const rank = Array.from(tags)
    .sort((a, b) => b[1] - a[1])
    .map(([tag, hits]) => '- ' + tag + ' · ' + hits + ' 次')
    .join('\n')
  const header = '# 简历深挖 · 高频查漏补缺\n\n## 高频考点\n\n' + rank + '\n\n'
  return header + markdown(rows, '简历深挖 · 按累计错答次数排序', false)
}

export function markdown(rows: Entry[], title: string, heading = true) {
  const sections = rows.map(({ question: q, selected, floor, at, mode, count }, i) => {
    const lines = [
      `## ${i + 1}. ${q.id.startsWith('hr-')?'HR':names[q.domain]} · ${q.prompt}`,
      `${mode === 'resume' ? '简历深挖' : '普通试炼'} · 第 ${floor} 层 · ${stamp(at)} · 错 ${count ?? 1} 次 · ${(q.resumeTags?.length ? q.resumeTags : q.tags).join(' / ')}`,
    ]
    if (q.codeSnippet) {
      const lang =
        q.domain === 'mysql'
          ? 'sql'
          : q.domain === 'redis' && !q.codeSnippet.includes(';')
            ? 'text'
            : q.codeSnippet.startsWith('java ')
              ? 'sh'
              : 'java'
      lines.push('```' + lang + '\n' + q.codeSnippet + '\n```')
    }
    lines.push(
      `- **我的选择**　${option(q, selected)}\n- **正确答案**　${option(q, q.answerIndex)}`,
      `**解析**　${q.explanation}`,
    )
    if (q.coursePart) lines.push(`[复习 · ${courseName} · P${q.coursePart}](${reviewUrl(q.coursePart)})`)
    return lines.join('\n\n')
  })
  return (
    [
      heading ? '# 八股尖塔 · 错题复盘' : '## 错题复盘',
      `${title} · 共 ${rows.length} 题`,
      ...sections,
    ].join('\n\n') + '\n'
  )
}