import type { Card } from "./types"
import { buildContext } from "./buildContext"
import { YAKU_LIST } from "../data/yaku"

export function evaluateYaku(cards: Card[] | undefined) {
  const safeCards = cards ?? []

  const ctx = buildContext(safeCards)

  const yaku = YAKU_LIST
    .map(y => y.check(ctx))
    .filter((v): v is NonNullable<typeof v> => v !== null)

  const total = yaku.reduce((sum, y) => sum + y.point, 0)

  return {
    yakus: yaku,
    total
  }
}
