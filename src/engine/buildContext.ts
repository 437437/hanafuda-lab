import roles from "../data/roles.json"
import type { Card, Context } from "./types"
import type { Count, Flags } from "./types"

export function buildContext(cards: Card[]): Context {
  const count: Count = { 光: 0, タネ: 0, タン: 0, カス: 0 }
  const flags: Flags = {}
  const kindCount: Record<string, number> = {}

  for (const card of cards) {
    // カテゴリ集計
    for (const [role, kinds] of Object.entries(roles)) {
      if (kinds.includes(card.kind)) {
        count[role as keyof Count]++
      }
    }

    // 種類別枚数
    kindCount[card.kind] = (kindCount[card.kind] ?? 0) + 1

    // 単体フラグ（意味があるものだけ）
    if (["花見", "月見", "雨", "猪", "鹿", "蝶", "盃"].includes(card.kind)) {
      flags[card.kind] = true
    }
  }

  return { count, flags, kindCount }
}

