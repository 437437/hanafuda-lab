// src/engine/gameReducer.ts
import type { GameState, Card } from "./types"
import { initGame } from "./initGame"
import {
  playHandCard,
  confirmPutToField,
  selectFieldCard,
  confirmCapture,
  drawFromDeck,
  declareKoiKoi,
  finishRound
} from "./gameActions"

export function reducer(
  state: GameState,
  action:
    | { type: "PLAY_HAND"; card: Card }
    | { type: "CONFIRM_PUT" }
    | { type: "SELECT_FIELD"; card: Card }
    | { type: "CONFIRM" }
    | { type: "DRAW" }
    | { type: "KOIKOI" }
    | { type: "AGARI" }
    | { type: "RESET" }
): GameState {
  switch (action.type) {
    case "PLAY_HAND":
      return playHandCard(state, action.card)
    
    case "CONFIRM_PUT":
      return confirmPutToField(state)

    case "SELECT_FIELD":
      return selectFieldCard(state, action.card)

    case "CONFIRM":
      return confirmCapture(state)

    case "DRAW":
      return drawFromDeck(state)
    
    case "KOIKOI":
      return declareKoiKoi(state)

    case "AGARI":
      return finishRound(state)

    case "RESET":
      return initGame()

    default:
      return state
  }
}
