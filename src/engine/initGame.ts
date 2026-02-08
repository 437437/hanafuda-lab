import type { GameState, Player, Card } from "./types"
import { cards } from "../data/cards"

function shuffle<T>(arr: T[]): T[] {
  return [...arr].sort(() => Math.random() - 0.5)
}

function decideParent(deck: Card[]): Player {
  const [a, b] = deck
  return a.month <= b.month ? "A" : "B"
}

export function initGame(): GameState {
  const shuffled = shuffle(cards)
  const parent = decideParent(shuffled)

  // 親決めに使った札を戻す
  const deck = shuffle(shuffled)

  return {
    phase: "play",
    parent,
    turn: parent,

    hands: {
      A: deck.slice(0, 8),
      B: deck.slice(8, 16)
    },
    field: deck.slice(16, 24),
    deck: deck.slice(24),

    captured: { A: [], B: [] },
    lastYakuIds: {
      A: [],
      B: []
    },
    lastYakuPoint: { A: 0, B: 0 }
  }
}
