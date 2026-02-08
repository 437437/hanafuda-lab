// components/CardRow.tsx
import type { Card } from "../engine/types"
import { CARD_WIDTH, CARD_HEIGHT } from "./cardStyle"

type Props = {
  cards: Card[]
  onCardClick?: (card: Card) => void
  highlightedCardId?: number
  selectableCardIds?: number[]
}

export function CardRow({
  cards,
  onCardClick,
  highlightedCardId,
  selectableCardIds
}: Props) {
  return (
    <div style={{ display: "flex", gap: 8 }}>
      {cards.map(card => {
        const isHighlighted = card.id === highlightedCardId
        const isSelectable =
          !selectableCardIds || selectableCardIds.includes(card.id)

        return (
          <div
            key={card.id}
            onClick={
              onCardClick && isSelectable
                ? () => onCardClick(card)
                : undefined
            }
            style={{
              width: CARD_WIDTH,
              height: CARD_HEIGHT,
              position: "relative",
              boxSizing: "border-box",

              border: "1px solid #333",
              borderRadius: 6,
              overflow: "hidden",

              boxShadow: isHighlighted
                ? "0 0 10px orange"
                : "2px 2px 4px rgba(0,0,0,0.2)",

              opacity: isSelectable ? 1 : 0.3,
              cursor:
                onCardClick && isSelectable
                  ? "pointer"
                  : "not-allowed"
            }}
          >
            {/* --- 背景画像 --- */}
            <div
              style={{
                position: "absolute",
                inset: 0,
                backgroundImage: `url(/src/images/${card.id}.jpg)`,
                backgroundSize: "cover",
                backgroundPosition: "center"
              }}
            />

            {/* --- オーバーレイ情報 --- */}
            <div
              style={{
                position: "absolute",
                inset: 0,
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                padding: 4,
                color: "#000",
                fontSize: 12,
                textShadow: "0 0 3px rgba(255,255,255,0.9)",
                pointerEvents: "none" // ← クリックはカード全体で受ける
              }}
            >
              <div>{card.month}月</div>
              <div style={{ fontWeight: "bold" }}>{card.kind}</div>
            </div>
          </div>
        )
      })}
    </div>
  )
}
