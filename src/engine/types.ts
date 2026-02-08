import type { CardKind } from "../constants/cardKinds"

export type Card = {
  id: number
  month: number
  kind: CardKind
}

export type Count = {
  光: number
  タネ: number
  タン: number
  カス: number
}

export type Flags = Record<string, boolean>
export type KindCount = Record<string, number>

export type Context = {
  count: Count              // 役カテゴリ用（光・タネ・タン・カス）
  flags: Flags              // 1枚あれば意味を持つ札
  kindCount: KindCount      // 種類ごとの枚数（赤短・青短など）
}

export type YakuResult = {
  name: string
  point: number
}

export type Yaku = {
  id: string
  name: string
  check: (ctx: Context) => YakuResult | null
}

export type Player = "A" | "B"

export type Phase =
  | "play"              // 手札を選ぶ
  | "confirmPut"        // ← 追加：場に出す確認
  | "selectFieldCard"
  | "draw"
  | "koiKoi"
  | "roundEnd"

// types.ts
export type GameState = {
  phase: Phase
  parent: Player
  turn: Player

  deck: Card[]
  field: Card[]
  hands: Record<Player, Card[]>
  captured: Record<Player, Card[]>

  pendingCard?: Card
  pendingFrom?: "hand" | "deck"
  selectableField?: Card[]
  selectedFieldCard?: Card

  lastYakuIds: Record<Player, string[]> 
  lastYakuPoint: Record<Player, number>
  koiKoiBy?: Player        // こいこい宣言した人
  winner?: Player
  roundPoint?: number     // この回の得点（最終確定時）
}
