import type { Card } from "../engine/types"

export function CardList({ cards }: { cards: Card[] }) {
  return (
    <div>
      <h3>獲得札</h3>
      <ul>
        {cards.map(c => (
          <li key={c.id}>
            {c.month}月 - {c.kind}
          </li>
        ))}
      </ul>
    </div>
  )
}
