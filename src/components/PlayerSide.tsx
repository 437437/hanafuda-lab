// src/components/PlayerSide.tsx
import type { Card } from "../engine/types"
import { ROLE_ORDER } from "../constants/roles"
import { groupCapturedByRole } from "../utils/groupCaptured"
import { CardRow } from "./CardRow"

type Props = {
  player: "A" | "B"
  score: number
  captured: Card[]
}

export function PlayerSide({ player, score, captured }: Props) {
  const grouped = groupCapturedByRole(captured)

  return (
    <div style={{ padding: 0 }}>
      <h2>Player {player}</h2>
      <div style={{ fontWeight: "bold", marginBottom: 8 }}>
        点数：{score}
      </div>

      {ROLE_ORDER.map(role => (
        <div key={role} style={{ marginBottom: 8 }}>
          <div style={{ fontSize: 12, opacity: 0.7 }}>{role}</div>
          <CardRow cards={grouped[role]} />
        </div>
      ))}
    </div>
  )
}
