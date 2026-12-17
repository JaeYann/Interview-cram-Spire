import { cards } from '../data/cards'
import type { CardId, CardInstance } from '../types/game'
import { shuffled } from './random'
import type { GameState } from './types'

// 牌堆操作只接收 combat.ts 创建的本次操作副本。牌组记录不带临时效果。
export function addCard(s: GameState, cardId: CardId): CardInstance {
  const card = { uid: 'card-' + s.nextUid++, cardId }
  s.deck.push(card)
  return card
}

export function draw(s: GameState, amount: number) {
  for (let i = 0; i < amount; i++) {
    if (!s.drawPile.length) {
      if (!s.discardPile.length) return
      s.drawPile = shuffled(s, s.discardPile)
      s.discardPile = []
    }
    s.hand.push({ ...s.drawPile.pop()! })
  }
}

export function deal(s: GameState) {
  draw(s, 4 - s.nextDrawPenalty)
  s.nextDrawPenalty = 0
}

export function discard(s: GameState, card: CardInstance) {
  const def = cards[card.cardId]
  if (def.isCurse) s.deck = s.deck.filter(c => c.uid !== card.uid)
  else if (!def.exhaust) s.discardPile.push(clean(card))
}

function clean({ uid, cardId }: CardInstance): CardInstance {
  return { uid, cardId }
}

export function clearHand(s: GameState) {
  // 未打出的消耗牌也能在下次洗牌时抽到。
  s.discardPile.push(...s.hand.map(clean))
  s.hand = []
}
