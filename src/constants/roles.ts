// src/constants/roles.ts
import type { CardKind } from "./cardKinds"

export const ROLE_ORDER = ["光", "タネ", "タン", "カス"] as const
export type Role = typeof ROLE_ORDER[number]

export const ROLES: Record<Role, readonly CardKind[]> = {
  光: ["光", "花見", "月見", "雨"],
  タネ: ["タネ", "猪", "鹿", "蝶", "盃"],
  タン: ["タン", "赤短", "青短"],
  カス: ["カス", "盃"]
} as const