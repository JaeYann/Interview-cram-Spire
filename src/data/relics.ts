import type { RelicDef, RelicId } from '../types/game'

export const relics: Record<RelicId, RelicDef> = {
  covering_index: {
    id: 'covering_index', name: '覆盖索引', domain: 'mysql',
    description: '答对 MySQL 题时，额外造成 8 点穿甲伤害。',
  },
  hot_key_cache: {
    id: 'hot_key_cache', name: '热点 Key 缓存', domain: 'redis',
    description: '每场战斗的第一题，自动排除 1 个错误选项。',
  },
  escape_analysis: {
    id: 'escape_analysis', name: '逃逸分析', domain: 'jvm',
    description: '每连续答对 2 题，获得 1 点精力，可带入下一回合。',
  },
  ali_manual: {
    id: 'ali_manual', name: '阿里开发手册', domain: 'general',
    description: '每场战斗开始时获得 12 点护盾。',
  },
  big_tech_intern: {
    id: 'big_tech_intern', name: '大厂实习证明', domain: 'general',
    description: '每场战斗首次答错时免疫伤害，不生成诅咒。',
  },
  fair_lock: {
    id: 'fair_lock', name: '公平锁', domain: 'juc',
    description: '永久免疫 MySQL 慢查询的伤害减半效果。',
  },
  iced_americano: {
    id: 'iced_americano', name: '冰美式续命', domain: 'general',
    description: '最大精力 +1。进入每个新楼层时失去 3 点心态。',
  },
  high_star_oss: {
    id: 'high_star_oss', name: '高星开源项目', domain: 'general',
    description: '每场战斗开始时削减敌人 15% 的生命值。',
  },
}
