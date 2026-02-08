// src/utils/groupCaptured.ts
import type { Card } from "../engine/types"
import { ROLES, ROLE_ORDER } from "../constants/roles"

type Role = typeof ROLE_ORDER[number]

export function groupCapturedByRole(cards: Card[]) {
  const result: Record<Role, Card[]> = {
    光: [],
    タネ: [],
    タン: [],
    カス: []
  }

  for (const card of cards) {
    for (const role of ROLE_ORDER) {
      if (ROLES[role].includes(card.kind)) {
        result[role].push(card)
        break
      }
    }
  }

  return result
}
