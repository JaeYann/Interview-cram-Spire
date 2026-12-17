import type { FloorConfig } from '../types/game'

export const floors: FloorConfig[] = [
  {
    floor: 1, act: 1, domain: 'redis', tier: 'normal',
    enemyName: '数据结构考官', enemyTitle: '缓存守卫', maxHp: 45, baseAttack: 12,
    specialDesc: '答对造成伤害，答错受到攻击并获得一张诅咒。',
  },
  {
    floor: 2, act: 1, domain: 'redis', tier: 'elite',
    enemyName: '缓存三灾考官', enemyTitle: '缓存三灾', maxHp: 70, baseAttack: 15,
    specialDesc: '连续答对缓存追问，额外造成 15 点穿甲伤害。',
  },
  {
    floor: 3, act: 1, domain: 'redis', tier: 'boss',
    enemyName: 'Redisson 分布式锁考官', enemyTitle: '脑裂', maxHp: 105, baseAttack: 16,
    specialDesc: '偶数回合获得 12 点护盾，答错触发脑裂，额外受伤 6 点。',
  },
  {
    floor: 4, act: 2, domain: 'mysql', tier: 'normal',
    enemyName: '慢 SQL 猎手', enemyTitle: '全表扫描', maxHp: 60, baseAttack: 15,
    specialDesc: '优先考察索引与 SQL，留意 15 秒慢查询时限。',
  },
  {
    floor: 5, act: 2, domain: 'mysql', tier: 'elite',
    enemyName: '隔离级别仲裁者', enemyTitle: '一致性读', maxHp: 85, baseAttack: 18,
    specialDesc: '连续答对隔离级别与 MVCC 追问，额外造成 15 点穿甲伤害。',
  },
  {
    floor: 6, act: 2, domain: 'mysql', tier: 'boss',
    enemyName: 'InnoDB 死锁制造机', enemyTitle: '死锁', maxHp: 125, baseAttack: 18,
    specialDesc: '每逢偶数回合随机锁定一张手牌，答对可解锁。',
  },
  {
    floor: 7, act: 3, domain: 'jvm', tier: 'normal',
    enemyName: '类加载守卫', enemyTitle: '双亲委派', maxHp: 75, baseAttack: 17,
    specialDesc: '考察 JVM 基础。答对释放 15% 堆内存，答错占用 25%。',
  },
  {
    floor: 8, act: 3, domain: 'jvm', tier: 'elite',
    enemyName: 'GC 调优专家', enemyTitle: '三色标记', maxHp: 100, baseAttack: 20,
    specialDesc: '连续答对垃圾回收追问，额外造成 15 点穿甲伤害。',
  },
  {
    floor: 9, act: 3, domain: 'jvm', tier: 'boss',
    enemyName: 'Full GC（STW 停顿）', enemyTitle: '全局停顿', maxHp: 145, baseAttack: 22,
    specialDesc: '蓄力后下一回合答对可打断，否则受 35 点伤害且下回合精力 −1。',
  },
  {
    floor: 10, act: 4, domain: 'juc', tier: 'normal',
    enemyName: '线程池面试官', enemyTitle: '竞态考验', maxHp: 85, baseAttack: 20,
    specialDesc: '优先考察线程池与并发基础。10 秒内答对触发并发暴击。',
  },
  {
    floor: 11, act: 4, domain: 'juc', tier: 'elite',
    enemyName: '锁升级教官', enemyTitle: '重量级锁', maxHp: 115, baseAttack: 22,
    specialDesc: '生命值降至一半时升级为重量级锁，攻击力 +5。连续答对追问可穿甲。',
  },
  {
    floor: 12, act: 4, domain: 'juc', tier: 'boss',
    enemyName: 'AQS 队列统帅', enemyTitle: '同步屏障', maxHp: 170, baseAttack: 24,
    specialDesc: '答对削减一层屏障，清空后两回合伤害 ×1.5。答错触发 CAS 自旋，额外受伤 6 点。',
  },
]
