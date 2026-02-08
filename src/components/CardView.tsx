import type { Card } from "../engine/types"
import "./CardView.css"

type Props = {
  card: Card
  onClick?: () => void
}

export function CardView({ card, onClick }: Props) {
  return (
    <div className="card" onClick={onClick}>
      <div className="card-month">{card.month}月</div>
      <div className="card-kind">{card.kind}</div>
    </div>
  )
}
