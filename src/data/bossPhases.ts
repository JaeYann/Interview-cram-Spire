// Only InnoDB changes its move table. The other bosses keep the original
// balance and gain a persistent visual form the first time they fall below half.
export const bossPhases = {
  redisson: { name: '熔锁', text: '锁芯熔化，余火沿铁链蔓延。' },
  innodb: { name: '双头狂暴', text: '进入第二阶段，攻击和锁牌强化。' },
  fullgc: { name: '时钟逆转', text: '巨像胸前的指针开始倒转。' },
  aqs: { name: '影阵', text: '统帅身后的影卫列阵。' },
}
export type BossId = keyof typeof bossPhases
