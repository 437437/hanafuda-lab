// src/constants/cardKinds.ts
export const CARD_KINDS = [
  "光", "花見", "月見", "雨",
  "タネ", "猪", "鹿", "蝶", "盃",
  "タン", "赤短", "青短",
  "カス"
] as const

export type CardKind = typeof CARD_KINDS[number]
