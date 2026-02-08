// components/DeckView.tsx
import { CARD_WIDTH, CARD_HEIGHT } from "./cardStyle"

export function DeckView({ count }: { count: number }) {
  return (
    <div
      style={{
        width: CARD_WIDTH,
        height: CARD_HEIGHT,
        border: "1px solid #333",
        borderRadius: 6,
        background: "#2e7d32",
        color: "#fff",

        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontWeight: "bold",

        boxShadow: "2px 2px 4px rgba(0,0,0,0.3)"
      }}
    >
      山札<br />{count}
    </div>
  )
}
