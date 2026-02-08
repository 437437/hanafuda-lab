// components/RoundEndModal.tsx
import { Modal } from "./Modal"
import type { YakuResult } from "../engine/types"

type Props = {
  open: boolean
  winner: "A" | "B"
  yakus: YakuResult[]
  point: number
  onClose: () => void
}

export function RoundEndModal({
  open,
  winner,
  yakus,
  point,
  onClose
}: Props) {
  return (
    <Modal open={open}>
      <h2>勝者：Player {winner}</h2>

      <ul>
        {yakus.map(y => (
          <li key={y.name}>
            {y.name}（{y.point}点）
          </li>
        ))}
      </ul>

      <div style={{ fontWeight: "bold", marginTop: 8 }}>
        得点：{point}点
      </div>

      <div style={{ marginTop: 16 }}>
        <button onClick={onClose}>OK</button>
      </div>
    </Modal>
  )
}
