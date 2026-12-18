import type { Adventure, Domain, EnemyTier, FloorConfig } from '../types/game'
import { floors } from './floors'
import { bossNames, type Stage } from '../engine/mapGenerator'

export const enemyIds = [
  'slime', 'reaper', 'bigkey', 'twins', 'disaster', 'redisson',
  'ghost', 'vampire', 'spider', 'mvcc', 'innodb',
  'gargoyle', 'leak', 'death', 'gc', 'fullgc',
  'assassin', 'philosopher', 'foreman', 'trainer', 'aqs', 'examiner', 'architect', 'hr',
] as const
export type EnemyId = typeof enemyIds[number]

export type IntentKind = 'attack' | 'heavy_attack' | 'multi_attack' | 'drain' |
  'debuff' | 'curse' | 'charge' | 'ultimate' | 'block' | 'thorns'

// 开场效果与答错时的攻击共用一个招式定义。power 为每击伤害，未指定时使用基础攻击。
export interface Move {
  kind: IntentKind
  name: string
  power?: number
  strikes?: number
  block?: number
  heal?: number
  thorns?: number
  weak?: number
  vulnerable?: number
  ttl?: number
  lock?: number
  energyLoss?: number
  cardLimit?: number
  heap?: number
  curse?: number
}

export interface EnemyDef {
  id: EnemyId
  name: string
  domain: Domain
  tier: EnemyTier
  maxHp: number
  baseAttack: number
  specialDesc: string
  intents: Move[]
  secondPhase?: Move[]
}

export const enemies: Record<EnemyId, EnemyDef> = {
  slime: {
    id: 'slime', name: '数据结构史莱姆', domain: 'redis', tier: 'normal', maxHp: 45, baseAttack: 10,
    specialDesc: '连续两次撞击，逐次消耗护盾。随后蜷缩防守。',
    intents: [
      { kind: 'multi_attack', name: '弹跳连击', power: 5, strikes: 2 },
      { kind: 'block', name: '弹性外壳', block: 6 },
    ],
  },
  reaper: {
    id: 'reaper', name: '过期淘汰收割者', domain: 'redis', tier: 'normal', maxHp: 42, baseAttack: 9,
    specialDesc: '给手牌附加 TTL。回合结束时，未使用的标记牌过期。',
    intents: [
      { kind: 'debuff', name: '惰性删除', ttl: 1 },
      { kind: 'attack', name: '淘汰轻击', power: 11, ttl: 2 },
    ],
  },
  bigkey: {
    id: 'bigkey', name: 'BigKey 巨魔', domain: 'redis', tier: 'normal', maxHp: 66, baseAttack: 17,
    specialDesc: '重击后阻塞队列，向弃牌堆塞入一张额外诅咒。',
    intents: [
      { kind: 'heavy_attack', name: '巨键压顶' },
      { kind: 'curse', name: '阻塞诅咒', curse: 1, power: 12 },
    ],
  },
  twins: {
    id: 'twins', name: '主从双子卫士', domain: 'redis', tier: 'normal', maxHp: 48, baseAttack: 12,
    specialDesc: '主从共享护盾，随后各发动一次攻击。',
    intents: [
      { kind: 'block', name: '主从联防', block: 12 },
      { kind: 'multi_attack', name: '双子协击', power: 6, strikes: 2 },
    ],
  },
  disaster: {
    id: 'disaster', name: '缓存三灾精英', domain: 'redis', tier: 'elite', maxHp: 70, baseAttack: 15,
    specialDesc: '穿透、击穿、雪崩轮换。连续答对追问额外造成 15 点穿甲伤害。',
    intents: [
      { kind: 'attack', name: '缓存穿透' },
      { kind: 'heavy_attack', name: '热点击穿', power: 18 },
      { kind: 'multi_attack', name: '雪崩连击', power: 5, strikes: 3 },
    ],
  },
  redisson: {
    id: 'redisson', name: 'Redisson 分布式锁', domain: 'redis', tier: 'boss', maxHp: 105, baseAttack: 16,
    specialDesc: '偶数回合看门狗续期，恢复 6 生命并获得 12 护盾。答错触发脑裂，额外受伤 6 点。',
    intents: [
      { kind: 'heavy_attack', name: '脑裂重击' },
      { kind: 'block', name: '看门狗续期', block: 12, heal: 6 },
    ],
  },
  ghost: {
    id: 'ghost', name: '慢 SQL 幽灵', domain: 'mysql', tier: 'normal', maxHp: 57, baseAttack: 15,
    specialDesc: '轮流施加虚弱和偷取精力。虚弱使答题伤害降低 25%。',
    intents: [
      { kind: 'debuff', name: '慢查询', weak: 1 },
      { kind: 'debuff', name: '精力窃取', energyLoss: 1 },
      { kind: 'attack', name: '全表扫荡' },
    ],
  },
  vampire: {
    id: 'vampire', name: '回表吸血鬼', domain: 'mysql', tier: 'normal', maxHp: 60, baseAttack: 15,
    specialDesc: '回表时吸取实际造成的伤害，等量回血并获得一半的护盾。',
    intents: [
      { kind: 'attack', name: '二级索引' },
      { kind: 'drain', name: '回表吸血', power: 10 },
    ],
  },
  spider: {
    id: 'spider', name: '间隙锁魔蛛', domain: 'mysql', tier: 'normal', maxHp: 63, baseAttack: 15,
    specialDesc: '蛛网锁住手牌。易伤使受到的攻击伤害增加 50%。',
    intents: [
      { kind: 'debuff', name: '间隙蛛网', lock: 1 },
      { kind: 'debuff', name: '毒液易伤', vulnerable: 1, power: 12 },
      { kind: 'multi_attack', name: '蛛刺齐射', power: 6, strikes: 3 },
    ],
  },
  mvcc: {
    id: 'mvcc', name: 'MVCC 仲裁者', domain: 'mysql', tier: 'elite', maxHp: 85, baseAttack: 18,
    specialDesc: '切换读视图获得护盾。连续答对隔离级别追问额外穿甲 15 点。',
    intents: [
      { kind: 'block', name: '读视图', block: 8 },
      { kind: 'multi_attack', name: '版本链', power: 9, strikes: 2 },
      { kind: 'debuff', name: '幻读', weak: 1 },
    ],
  },
  innodb: {
    id: 'innodb', name: 'InnoDB 死锁双头魔像', domain: 'mysql', tier: 'boss', maxHp: 125, baseAttack: 18,
    specialDesc: '偶数回合锁住一张手牌。生命低于一半时双头狂暴，攻击增强并多锁一张。',
    intents: [
      { kind: 'attack', name: '记录锁' },
      { kind: 'debuff', name: '死锁', lock: 1 },
    ],
    secondPhase: [
      { kind: 'multi_attack', name: '双头狂击', power: 12, strikes: 2 },
      { kind: 'debuff', name: '双重死锁', lock: 2, power: 24 },
    ],
  },
  gargoyle: {
    id: 'gargoyle', name: '双亲委派石像鬼', domain: 'jvm', tier: 'normal', maxHp: 75, baseAttack: 17,
    specialDesc: '交替使用石肤和荆棘。荆棘反弹 4 点伤害，可用护盾抵挡。',
    intents: [
      { kind: 'block', name: '石肤', block: 10 },
      { kind: 'thorns', name: '石刺反击', thorns: 4 },
    ],
  },
  leak: {
    id: 'leak', name: '内存泄漏软泥', domain: 'jvm', tier: 'normal', maxHp: 70, baseAttack: 16,
    specialDesc: '每回合额外占用 20% 堆内存。到达 100% 时触发 OOM。',
    intents: [
      { kind: 'debuff', name: '泄漏蔓延', heap: 20 },
      { kind: 'multi_attack', name: '黏液分裂', power: 8, strikes: 2, heap: 20 },
    ],
  },
  death: {
    id: 'death', name: '三色标记死神', domain: 'jvm', tier: 'normal', maxHp: 72, baseAttack: 17,
    specialDesc: '先标记两回合易伤，再以重击收割。护盾可以抵挡攻击。',
    intents: [
      { kind: 'debuff', name: '死亡标记', vulnerable: 2, power: 10 },
      { kind: 'heavy_attack', name: '标记清除', power: 18 },
      { kind: 'attack', name: '重新标记' },
    ],
  },
  gc: {
    id: 'gc', name: 'GC 调优专家', domain: 'jvm', tier: 'elite', maxHp: 100, baseAttack: 20,
    specialDesc: '吸取心态后制造内存碎片，连续答对垃圾回收追问可穿甲。',
    intents: [
      { kind: 'attack', name: '初始标记' },
      { kind: 'drain', name: '并发回收', power: 16 },
      { kind: 'curse', name: '内存碎片', curse: 1 },
    ],
  },
  fullgc: {
    id: 'fullgc', name: 'Full GC 停顿巨像', domain: 'jvm', tier: 'boss', maxHp: 145, baseAttack: 22,
    specialDesc: '蓄力后下一回合答对可打断 STW，否则受 35 点伤害且下回合精力 −1。',
    intents: [
      { kind: 'attack', name: '并发标记' },
      { kind: 'charge', name: 'STW 蓄力' },
      { kind: 'ultimate', name: 'STW 停顿', power: 35 },
    ],
  },
  assassin: {
    id: 'assassin', name: 'ABA 幻影刺客', domain: 'juc', tier: 'normal', maxHp: 79, baseAttack: 14,
    specialDesc: '以三段幻影连击突袭，标记易伤后再度袭来。',
    intents: [
      { kind: 'multi_attack', name: 'ABA 连击', power: 4, strikes: 3 },
      { kind: 'debuff', name: '版本错觉', vulnerable: 1 },
      { kind: 'multi_attack', name: '幻影乱舞', power: 5, strikes: 4 },
    ],
  },
  philosopher: {
    id: 'philosopher', name: '死锁哲学家', domain: 'juc', tier: 'normal', maxHp: 81, baseAttack: 18,
    specialDesc: '先施加虚弱并限制出牌数，下回合进一步收紧至一张。',
    intents: [
      { kind: 'debuff', name: '循环等待', cardLimit: 2, weak: 1 },
      { kind: 'debuff', name: '资源互斥', cardLimit: 1 },
      { kind: 'multi_attack', name: '双重争用', power: 10, strikes: 2 },
    ],
  },
  foreman: {
    id: 'foreman', name: '线程池监工', domain: 'juc', tier: 'normal', maxHp: 85, baseAttack: 20,
    specialDesc: '任务每回合堆积一层，三层时触发拒绝策略，答错承受 42 点伤害。',
    intents: [
      { kind: 'attack', name: '任务入队' },
      { kind: 'charge', name: '队列饱和' },
      { kind: 'ultimate', name: '拒绝策略', power: 42 },
    ],
  },
  trainer: {
    id: 'trainer', name: '锁升级教官', domain: 'juc', tier: 'elite', maxHp: 115, baseAttack: 22,
    specialDesc: '逐回合升级锁。生命降至一半时直接进入重量级锁，攻击力 +5。',
    intents: [
      { kind: 'attack', name: '无锁' },
      { kind: 'attack', name: '偏向锁', power: 23 },
      { kind: 'heavy_attack', name: '轻量级锁', power: 25 },
      { kind: 'heavy_attack', name: '重量级锁', power: 27 },
    ],
  },
  aqs: {
    id: 'aqs', name: 'AQS 队列统帅', domain: 'juc', tier: 'boss', maxHp: 170, baseAttack: 24,
    specialDesc: '答对削减一层屏障，清空后两回合伤害 ×1.5。答错触发 CAS 自旋，额外受伤 6 点。',
    intents: [
      { kind: 'attack', name: '入队自旋' },
      { kind: 'multi_attack', name: '同步连击', power: 8, strikes: 3 },
      { kind: 'heavy_attack', name: '独占唤醒' },
    ],
  },
  examiner: {
    id:'examiner',domain:'redis',tier:'boss',name:bossNames.first_round,maxHp:115,baseAttack:16,
    specialDesc:'起手落印，随后封卷叠甲。生命低于一半后，重击从 20 提升至 24。',
    intents:[
      {kind:'heavy_attack',name:'朱印驳回',power:20},
      {kind:'block',name:'封卷',block:10,power:12},
      {kind:'attack',name:'逐条核验'},
    ],
    secondPhase:[
      {kind:'heavy_attack',name:'朱印驳回',power:24},
      {kind:'block',name:'密卷重封',block:14,power:14},
      {kind:'heavy_attack',name:'朱印驳回',power:24},
    ],
  },
  architect: {
    id:'architect',domain:'jvm',tier:'boss',name:bossNames.second_round,maxHp:150,baseAttack:19,
    specialDesc:'星轨连斩三次，随后限制出牌并叠甲。生命低于一半后，每击伤害从 6 提升至 8。',
    intents:[
      {kind:'multi_attack',name:'星轨三裁',power:6,strikes:3},
      {kind:'debuff',name:'接口收束',cardLimit:2,power:15},
      {kind:'block',name:'架构屏障',block:14},
    ],
    secondPhase:[
      {kind:'multi_attack',name:'星轨三裁',power:8,strikes:3},
      {kind:'debuff',name:'接口封锁',cardLimit:1,power:17},
      {kind:'multi_attack',name:'星轨三裁',power:8,strikes:3},
    ],
  },
  hr: {
    id:'hr',domain:'juc',tier:'boss',name:bossNames.hr_round,maxHp:145,baseAttack:17,
    specialDesc:'答偏扣除 10 枚筹码。谈薪官会先压价、试探底线，再落下金秤。防线低于一半后，金秤基础伤害从 18 提升至 22。',
    intents:[
      {kind:'block',name:'预算封顶',block:10,power:12},
      {kind:'multi_attack',name:'连环压价',power:6,strikes:3},
      {kind:'debuff',name:'期限施压',vulnerable:2,power:9},
      {kind:'heavy_attack',name:'金秤裁决',power:18},
    ],
    secondPhase:[
      {kind:'heavy_attack',name:'金秤裁决',power:22},
      {kind:'multi_attack',name:'终轮压价',power:7,strikes:3},
      {kind:'debuff',name:'签约倒计时',vulnerable:2,power:10},
      {kind:'heavy_attack',name:'金秤裁决',power:22},
    ],
  },
}

export type Encounter = { domain: Domain; tier:EnemyTier; title?:string; hr?:boolean }
export const interviewBosses = {first_round:'examiner',second_round:'architect',hr_round:'hr'} as const
const regionalEnemies = enemyIds.filter(id => !Object.values<string>(interviewBosses).includes(id))
type FloorRef = { stage?:Stage; floor: number; adventure?: Adventure; encounter?:Encounter }
const actByDomain = { redis: 1, mysql: 2, jvm: 3, juc: 4 } as const

export function enemyPool({ floor, adventure, encounter, stage }: FloorRef):EnemyId[] {
  // The recruitment round chooses the examiner. The subject still chooses the questions.
  if(encounter?.tier==='boss' && stage) return [interviewBosses[stage]]
  if(encounter?.hr)return ['hr']
  if(encounter)return regionalEnemies.filter(id=>enemies[id].domain===encounter.domain && enemies[id].tier===encounter.tier)
  const base = floors[floor - 1]
  const domain = adventure?.domains[floor - 1] ?? base.domain
  return regionalEnemies.filter(id => enemies[id].domain === domain && enemies[id].tier === base.tier)
}

export function getFloor(s: FloorRef & { enemyId: EnemyId }): FloorConfig {
  if (s.encounter) {
    const {domain,tier,title,hr}=s.encounter
    const enemy=enemies[s.enemyId]
    const maxHp=hr && tier!=='boss' ? (tier==='elite'?90:55) : enemy.maxHp
    return { floor:s.floor, act:actByDomain[domain], domain, tier, maxHp,
      enemyName:title || enemy.name, enemyTitle:enemy.name, baseAttack:enemy.baseAttack, specialDesc:enemy.specialDesc }
  }
  const base = floors[s.floor - 1]
  const domain = s.adventure?.domains[s.floor - 1] ?? base.domain
  const actual = enemies[s.enemyId]
  const enemy = actual?.domain === domain && actual.tier === base.tier ? actual : enemies[enemyPool(s)[0]]
  return {
    ...base, domain, act: actByDomain[domain],
    enemyName: s.adventure?.titles[s.floor - 1]?.trim() || enemy.name,
    enemyTitle: enemy.name,
    maxHp: enemy.maxHp, baseAttack: enemy.baseAttack, specialDesc: enemy.specialDesc,
  }
}
