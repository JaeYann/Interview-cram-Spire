import { redis } from './redis'
import { mysql } from './mysql'
import { jvm } from './jvm'
import { juc } from './juc'
import type { Domain, Question } from '../../types/game'
import { heimaRedis } from './heimaRedis'
import { heimaMysql } from './heimaMysql'
import { heimaJvm } from './heimaJvm'
import { heimaJuc } from './heimaJuc'

// Never reuse a pre-course ID. Existing mistakes contain only that ID and its option index.
export const originalQuestions: Question[] = [...redis, ...mysql, ...jvm, ...juc]
export const questions: Question[] = [...heimaRedis, ...heimaMysql, ...heimaJvm, ...heimaJuc]
export const questionById = new Map(questions.map((q) => [q.id, q]))
export function findQuestions(domain: Domain, tag?: string) {
  return questions.filter((q) => q.domain === domain && (!tag || q.tags.includes(tag)))
}
