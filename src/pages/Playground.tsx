import { useReducer, useEffect, useState } from "react"
import { initGame } from "../engine/initGame"
import { reducer } from "../engine/gameReducer"
import { CardRow } from "../components/CardRow"
import { DeckView } from "../components/DeckView"
import { evaluateYaku } from "../engine/evaluateYaku"
import { PlayerSide } from "../components/PlayerSide"
import { KoiKoiModal } from "../components/KoiKoiModal"
import { RoundEndModal } from "../components/RoundEndModal"

export function Playground() {
  const [state, dispatch] = useReducer(reducer, undefined, initGame)

  const yakuA = evaluateYaku(state.captured.A)
  const yakuB = evaluateYaku(state.captured.B)
  const yakuCurrent =
  state.turn === "A"
    ? evaluateYaku(state.captured.A)
    : evaluateYaku(state.captured.B)

  const [resetOpen, setResetOpen] = useState(false)

  // draw フェーズは自動処理
  useEffect(() => {
    if (state.phase === "draw") {
      dispatch({ type: "DRAW" })
    }
  }, [state.phase])

  return (
    <div style={{ padding: 0 }}>
      <div
        style={{
            display: "grid",
            gridTemplateColumns: "1fr 2fr 1fr",
            gap: 16,
            padding: 0
        }}
        >
        {/* -------- Left : Player B -------- */}
        <PlayerSide
            player="B"
            score={yakuB.total}
            captured={state.captured.B}
        />

        {/* -------- Center -------- */}
        <div>
            <h2>手番：Player {state.turn}</h2>

            {state.koiKoiBy && (
            <div style={{ color: "red", fontWeight: "bold" }}>
                ⚠ こいこい中：Player {state.koiKoiBy}
            </div>
            )}

            <button onClick={() => setResetOpen(true)}>リセット</button>

            <KoiKoiModal
              open={state.phase === "koiKoi"}
              player={state.turn}
              yakus={yakuCurrent.yakus}
              total={yakuCurrent.total}
              canKoiKoi={!state.koiKoiBy}
              onAgari={() => dispatch({ type: "AGARI" })}
              onKoiKoi={() => dispatch({ type: "KOIKOI" })}
            />

            <RoundEndModal
              open={state.phase === "roundEnd"}
              winner={state.winner!}
              yakus={evaluateYaku(state.captured[state.winner!]).yakus}
              point={state.roundPoint!}
              onClose={() => dispatch({ type: "RESET" })}
            />

            {/* --- KoiKoi / Finish --- */}
            {state.phase === "koiKoi" && (
              <div style={{ margin: "12px 0" }}>
                  <h3>役が成立しました</h3>
                  <button onClick={() => dispatch({ type: "AGARI" })}>あがり</button>
                  {!state.koiKoiBy && (
                    <button onClick={() => dispatch({ type: "KOIKOI" })}>
                        こいこい
                    </button>
                  )}
              </div>
            )}

            {state.phase === "roundEnd" && (
            <div style={{ margin: "12px 0" }}>
                <h3>勝者：Player {state.winner}</h3>
                <p>得点：{state.roundPoint}</p>
            </div>
            )}

            {/* --- Player B hand --- */}
            <h3>Player B 手札</h3>
            <CardRow
            cards={state.hands.B}
            highlightedCardId={
                state.pendingFrom === "hand" ? state.pendingCard?.id : undefined
            }
            onCardClick={
                state.turn === "B" && state.phase === "play"
                ? c => dispatch({ type: "PLAY_HAND", card: c })
                : undefined
            }
            />

            {/* --- Field --- */}
            <h3>場</h3>

            <div
            style={{
                display: "grid",
                gridTemplateColumns: "1fr auto auto", // 場札 | めくり | 山札
                gap: 16,
                alignItems: "center"
            }}
            >
                {/* --- 場札（上下上下） --- */}
                <div
                    style={{
                    display: "grid",
                    gridTemplateRows: "repeat(2, auto)",
                    gridAutoFlow: "column",
                    gap: 8,
                    padding: 8,
                    background: "#0b6623",
                    borderRadius: 8
                    }}
                >
                    <CardRow
                    cards={state.field}
                    highlightedCardId={state.selectedFieldCard?.id}
                    selectableCardIds={
                        state.phase === "selectFieldCard"
                        ? state.selectableField?.map(c => c.id)
                        : undefined
                    }
                    onCardClick={
                        state.phase === "selectFieldCard"
                        ? c => dispatch({ type: "SELECT_FIELD", card: c })
                        : undefined
                    }
                    />
                </div>

                {/* --- めくられた札 --- */}
                {state.pendingFrom === "deck" && state.pendingCard ? (
                    <div
                    style={{
                        padding: 8,
                        background: "#eee",
                        borderRadius: 8
                    }}
                    >
                    <CardRow
                        cards={[state.pendingCard]}
                        highlightedCardId={state.pendingCard.id}
                    />
                    </div>
                ) : (
                    // めくりが無いときもレイアウトを崩さないための空枠
                    <div />
                )}

                {/* --- 山札 --- */}
                <div>
                    <DeckView count={state.deck.length} />
                </div>
            </div>

            {/* 場札を取る */}
            {state.phase === "selectFieldCard" && (
                <button
                    disabled={!state.selectedFieldCard}
                    onClick={() => dispatch({ type: "CONFIRM" })}
                >
                    この札を取る
                </button>
            )}

            {/* 場に出す */}
            {state.phase === "confirmPut" && (
                <button onClick={() => dispatch({ type: "CONFIRM_PUT" })}>
                この札を場に出す
                </button>
            )}

            {/* --- Player A hand --- */}
            <h3>Player A 手札</h3>
            <CardRow
            cards={state.hands.A}
            highlightedCardId={
                state.pendingFrom === "hand" ? state.pendingCard?.id : undefined
            }
            onCardClick={
                state.turn === "A" && state.phase === "play"
                ? c => dispatch({ type: "PLAY_HAND", card: c })
                : undefined
            }
            />
        </div>

        {/* -------- Right : Player A -------- */}
        <PlayerSide
            player="A"
            score={yakuA.total}
            captured={state.captured.A}
        />
      </div>

      {/* --- Reset Confirm Modal --- */}
      {resetOpen && (
        <div
            style={{
            position: "fixed",
            inset: 0,
            background: "rgba(0,0,0,0.4)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 1000
            }}
        >
            <div
            style={{
                background: "white",
                padding: 24,
                borderRadius: 8,
                minWidth: 240
            }}
            >
            <h3>リセットしますか？</h3>
            <p>現在の対局は失われます。</p>

            <div style={{ display: "flex", gap: 8, marginTop: 16 }}>
                <button
                onClick={() => {
                    dispatch({ type: "RESET" })
                    setResetOpen(false)
                }}
                >
                リセットする
                </button>
                <button onClick={() => setResetOpen(false)}>
                キャンセル
                </button>
            </div>
            </div>
        </div>
      )}
    </div>
  )
}
