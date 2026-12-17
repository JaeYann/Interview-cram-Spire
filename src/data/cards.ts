import type { CardDef, CardId } from '../types/game'

export const cards: Record<CardId, CardDef> = {
  confident_answer: {
    id: 'confident_answer', name: '自信作答', domain: 'general', cost: 0,
    description: '本回合答对时，伤害 +8。',
  },
  deep_breath: {
    id: 'deep_breath', name: '深呼吸稳住', domain: 'general', cost: 1,
    description: '立即获得 12 点护盾。',
  },
  bloom_filter: {
    id: 'bloom_filter', name: '布隆过滤器', domain: 'redis', cost: 1,
    description: '排除 2 个错误选项，每题限用一次。',
  },
  read_source_hint: {
    id: 'read_source_hint', name: '看源码提示', domain: 'general', cost: 1,
    description: '显示本题提示，获得 5 点护盾。',
  },
  steer_topic: {
    id: 'steer_topic', name: '引导话题', domain: 'general', cost: 1,
    description: '换一道擅长领域的题，结束当前追问。',
  },
  circuit_breaker: {
    id: 'circuit_breaker', name: '熔断降级', domain: 'general', cost: 2,
    description: '跳过本题，保留连击，免疫攻击。下回合获得 8 点护盾。',
  },
  mvcc_snapshot: {
    id: 'mvcc_snapshot', name: 'MVCC 快照', domain: 'mysql', cost: 1,
    description: '本回合答错免伤，不加诅咒，保留连击。',
  },
  minor_gc: {
    id: 'minor_gc', name: 'Minor GC', domain: 'jvm', cost: 1,
    description: '净化手中所有诅咒，每张 +8 护盾、+4 心态。无诅咒则抽 2 张。',
  },
  threadlocal_isolate: {
    id: 'threadlocal_isolate', name: 'ThreadLocal 隔离', domain: 'juc', cost: 0,
    description: '精力 +1，本回合免超时、死锁与 STW。下回合少抽 1 张。',
  },
  index_pushdown: {
    id: 'index_pushdown', name: '索引下推', domain: 'mysql', cost: 1,
    description: '本回合答对伤害 ×1.6，若为 MySQL 题再抽 1 张。',
  },
  aof_rewrite: {
    id: 'aof_rewrite', name: 'AOF 重写', domain: 'redis', cost: 1, exhaust: true,
    description: '回复 1 点精力，抽 2 张牌。本场战斗消耗。',
  },
  rbtree_balance: {
    id: 'rbtree_balance', name: '红黑树平衡', domain: 'juc', cost: 2,
    description: '获得 15 点护盾，本回合答对时每层连击多造成 6 点伤害。',
  },
  reverse_interview: {
    id: 'reverse_interview', name: '反客为主', domain: 'general', cost: 2,
    description: '直接造成 14 点伤害，敌人本回合攻击减半。',
  },
  all_in_gamble: {
    id: 'all_in_gamble', name: '背水一战', domain: 'general', cost: 0,
    description: '6 秒内答对伤害 ×2.2，超时或答错承受 ×1.5 伤害。',
  },
  knowledge_gap_curse: {
    id: 'knowledge_gap_curse', name: '知识盲区', domain: 'curse', cost: 1,
    exhaust: true, isCurse: true,
    description: '打出永久净化。留在手中，回合结束时失去 4 点心态。',
  },
}

export const starterCards: CardId[] = [
  'confident_answer', 'confident_answer', 'deep_breath', 'deep_breath',
  'bloom_filter', 'read_source_hint', 'steer_topic', 'circuit_breaker',
]

export const rewardCards: CardId[] = [
  'mvcc_snapshot', 'minor_gc', 'threadlocal_isolate', 'index_pushdown',
  'aof_rewrite', 'rbtree_balance', 'reverse_interview', 'all_in_gamble',
]
