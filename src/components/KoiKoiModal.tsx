// components/KoiKoiModal.tsx
import type { YakuResult } from "../engine/types"
import { Modal } from "./Modal"

type Props = {
  open: boolean
  player: "A" | "B"
  yakus: YakuResult[]
  total: number
  canKoiKoi: boolean
  onAgari: () => void
  onKoiKoi: () => void
}

export function KoiKoiModal({
  open,
  player,
  yakus,
  total,
  canKoiKoi,
  onAgari,
  onKoiKoi
}: Props) {
  return (
    <Modal open={open}>
      <h2>Player {player} 役成立</h2>

      <ul>
        {yakus.map(y => (
          <li key={y.name}>
            {y.name}（{y.point}点）
          </li>
        ))}
      </ul>

      <div style={{ fontWeight: "bold", marginTop: 8 }}>
        合計：{total}点
      </div>

      <div style={{ marginTop: 16, display: "flex", gap: 8 }}>
        <button onClick={onAgari}>あがり</button>
        {canKoiKoi && (
          <button onClick={onKoiKoi}>こいこい</button>
        )}
      </div>
    </Modal>
  )
}
