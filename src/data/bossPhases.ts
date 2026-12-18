// The engine and gallery share the same below-half threshold and status labels.
export const bossPhases = {
  examiner: { name: '赤卷开封', text: '朱印重击增至 24 点，封卷获得 14 点护盾。' },
  architect: { name: '浑天星仪', text: '三裁每击增至 8 点，接口封锁时限制出牌一张。' },
  hr: { name: '金羽加冕', text: '金秤基础伤害增至 22 点，终轮压价每击 7 点。' },
  redisson: { name: '熔锁', text: '锁芯熔化，余火沿铁链蔓延。' },
  innodb: { name: '双头狂暴', text: '进入第二阶段，攻击和锁牌强化。' },
  fullgc: { name: '时钟逆转', text: '巨像胸前的指针开始倒转。' },
  aqs: { name: '影阵', text: '统帅身后的影卫列阵。' },
}
export type BossId = keyof typeof bossPhases
