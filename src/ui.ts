import type { Domain } from './types/game'
import type { CSSProperties } from 'react'
export const domains: Domain[] = ['redis', 'mysql', 'jvm', 'juc']
export const names = {
  redis: 'Redis',
  mysql: 'MySQL',
  jvm: 'JVM',
  juc: 'JUC',
  general: '通用',
  curse: '诅咒',
}
export const colors = {
  redis: '#8c2626',
  mysql: '#244f73',
  jvm: '#8f5318',
  juc: '#5a2e6e',
  general: '#55432c',
  curse: '#262326',
}
export const accent = (id: keyof typeof colors) => ({ '--tone': colors[id] }) as CSSProperties
export const letters = 'ABCD'
export const stages = { redis: '余烬回廊', mysql: '沉铁地窟', jvm: '熔火深井', juc: '幽冥王座' }
export const rules = {
  redis: '偶数回合标记一张 TTL 手牌，回合结束时过期。',
  mysql: '超过 15 秒仍可作答，本题伤害减半。',
  jvm: '答错 +25%，答对 −15%，每张残留诅咒 +10%。满 100% 时失去 30 心态，重置至 30%。',
  juc: '10 秒内答对，伤害 ×1.35。',
}
