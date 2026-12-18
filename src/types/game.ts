export type Domain = 'redis' | 'mysql' | 'jvm' | 'juc';
export type Difficulty = 1 | 2 | 3; // 1=基础小怪, 2=原理精英, 3=实战Boss
export type EnemyTier = 'normal' | 'elite' | 'boss';

export interface Adventure {
  source: 'local' | 'ai'
  questions: Question[]
  domains: Domain[]
  titles: string[]
}

export interface Question {
  coursePart?: number;        // 黑马 2023 面试专题的 B 站分集
  resumeTags?: string[];
  id: string;                 // 如 "redis_001"
  domain: Domain;
  difficulty: Difficulty;
  prompt: string;             // 题干（严格控制在 65 字以内）
  codeSnippet?: string;       // 可选：SQL 或 Java 代码片段（用于实战/找茬题）
  options: [string, string, string, string]; // 固定 4 选项
  answerIndex: 0 | 1 | 2 | 3;
  hint: string;               // 15字以内关键词提示（供《看源码提示》牌使用）
  explanation: string;        // 40~80字精准核心原理解析
  followUpId?: string;        // 精英怪连环追问的下一题 ID
  tags: string[];             // 如 ["B+树", "索引失效"]
}

export type CardId =
  | 'confident_answer'
  | 'deep_breath'
  | 'bloom_filter'
  | 'read_source_hint'
  | 'steer_topic'
  | 'circuit_breaker'
  | 'mvcc_snapshot'
  | 'minor_gc'
  | 'threadlocal_isolate'
  | 'index_pushdown'
  | 'aof_rewrite'
  | 'rbtree_balance'
  | 'reverse_interview'
  | 'all_in_gamble'
  | 'knowledge_gap_curse';

export interface CardDef {
  id: CardId;
  name: string;
  cost: number;
  domain: Domain | 'general' | 'curse';
  description: string;
  exhaust?: boolean;          // 打出后本场战斗移除
  isCurse?: boolean;
}

export interface CardInstance {
  uid: string;                // 单局内唯一实例 ID
  cardId: CardId;
  ttl?: number;               // Redis 区域特性：剩余有效回合数
  locked?: boolean;           // MySQL Boss 特性：死锁状态本回合不可打出
}

export type RelicId =
  | 'covering_index'
  | 'hot_key_cache'
  | 'escape_analysis'
  | 'ali_manual'
  | 'big_tech_intern'
  | 'fair_lock'
  | 'iced_americano'
  | 'high_star_oss';

export interface RelicDef {
  id: RelicId;
  name: string;
  domain: Domain | 'general';
  description: string;
}

export interface FloorConfig {
  floor: number;              // 面试节点序号
  act: 1 | 2 | 3 | 4;         // 1:Redis, 2:MySQL, 3:JVM, 4:JUC
  domain: Domain;
  tier: EnemyTier;
  enemyName: string;
  enemyTitle: string;
  maxHp: number;
  baseAttack: number;
  specialDesc: string;        // UI 上展示给玩家的 Boss/精英机制说明
}

export type GamePhase =
  | 'title'
  | 'map'
  | 'event'
  | 'shop'
  | 'combat'
  | 'answer_feedback'         // 答题后展示解析，等待玩家点击继续
  | 'reward'
  | 'campfire'
  | 'victory'
  | 'defeat';