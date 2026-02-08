// src/pages/Learning.tsx
import { CardRow } from "../components/CardRow"
import { cards } from "../data/cards"

export function Learning() {
  // 4枚ずつに分割
  const rows = []
  for (let i = 0; i < cards.length; i += 4) {
    rows.push(cards.slice(i, i + 4))
  }

  return (
    <div style={{ padding: 16 }}>
      <h1>花札カード一覧（学習用）</h1>

      {rows.map((row, index) => (
        <div key={index} style={{ marginBottom: 12 }}>
          <CardRow cards={row} />
        </div>
      ))}
    </div>
  )
}
