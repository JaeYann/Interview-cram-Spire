// 随机游标随局面一起保存。相同局面、时间和操作可以精确重放。
type Cursor = { seed: number }

export function roll(cursor: Cursor, size: number): number {
  cursor.seed = (Math.imul(cursor.seed, 1664525) + 1013904223) >>> 0
  return Math.floor((cursor.seed / 0x100000000) * size)
}

export function shuffled<T>(cursor: Cursor, source: readonly T[]): T[] {
  const copy = [...source]
  for (let i = copy.length - 1; i > 0; i--) {
    const other = roll(cursor, i + 1)
    const previous = copy[i]
    copy[i] = copy[other]
    copy[other] = previous
  }
  return copy
}
