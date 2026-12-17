import { redis } from './redis'
import { mysql } from './mysql'
import { jvm } from './jvm'
import { juc } from './juc'
import type { Domain, Question } from '../../types/game'
export const questions: Question[] = [...redis, ...mysql, ...jvm, ...juc]
export const questionById = new Map(questions.map(q => [q.id, q]))
export function findQuestions(domain: Domain, tag?: string) {
  return questions.filter(q => q.domain === domain && (!tag || q.tags.includes(tag)))
}
