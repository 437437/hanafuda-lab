// src/engine/gameActions.ts
import type { GameState, Card } from "./types"
import { evaluateYaku } from "./evaluateYaku"

/**
 * Step1: 手札を出す
 */
export function playHandCard(state: GameState, card: Card): GameState {
  const candidates = state.field.filter(f => f.month === card.month)

  return {
    ...state,
    pendingCard: card,
    pendingFrom: "hand",
    selectableField: candidates,
    selectedFieldCard: undefined,
    phase: candidates.length > 0 ? "selectFieldCard" : "confirmPut"
  }
}

export function confirmPutToField(state: GameState): GameState {
  const { pendingCard, turn } = state
  if (!pendingCard) return state

  return {
    ...state,
    hands: {
      ...state.hands,
      [turn]: state.hands[turn].filter(c => c.id !== pendingCard.id)
    },
    field: [...state.field, pendingCard],
    pendingCard: undefined,
    pendingFrom: undefined,
    selectableField: undefined,
    selectedFieldCard: undefined,
    phase: "draw"
  }
}

/**
 * Step2: 場札を選ぶ
 */
export function selectFieldCard(
  state: GameState,
  fieldCard: Card
): GameState {
  const { pendingCard, selectableField } = state

  if (!pendingCard) return state

  // ★ 月が一致しないものは無視
  if (fieldCard.month !== pendingCard.month) {
    return state
  }

  // ★ selectableField に含まれていないものも無視
  if (
    selectableField &&
    !selectableField.some(c => c.id === fieldCard.id)
  ) {
    return state
  }

  return {
    ...state,
    selectedFieldCard: fieldCard
  }
}

/**
 * Step3: OKで確定（手札 or 山札 共通）
 */
export function confirmCapture(state: GameState): GameState {
  const { pendingCard, selectedFieldCard, turn, pendingFrom } = state

  let field = state.field
  let captured = state.captured
  let hands = state.hands

  if (!pendingCard) return state

  // 手札由来ならここで初めて手札から消す
  if (pendingFrom === "hand") {
    hands = {
      ...hands,
      [turn]: hands[turn].filter(c => c.id !== pendingCard.id)
    }
  }

  if (selectedFieldCard) {
    field = field.filter(c => c.id !== selectedFieldCard.id)
    captured = {
      ...captured,
      [turn]: [...captured[turn], pendingCard, selectedFieldCard]
    }
  } else {
    field = [...field, pendingCard]
  }

  const nextState = {
    ...state,
    hands,
    field,
    captured,
    pendingCard: undefined,
    pendingFrom: undefined,
    selectableField: undefined,
    selectedFieldCard: undefined
  }

  // ★ 分岐ここが大事
  if (pendingFrom === "hand") {
    return {
      ...nextState,
      phase: "draw"
    }
  }

  // 山札由来なら即ターン終了
  return endTurn(nextState)
}

/**
 * Step4: 山札を引く
 */
export function drawFromDeck(state: GameState): GameState {
  if (state.deck.length === 0) {
    return endTurn(state)
  }

  const [drawn, ...rest] = state.deck
  const candidates = state.field.filter(c => c.month === drawn.month)

  // 取れる → 選択フェーズ
  if (candidates.length > 0) {
    return {
      ...state,
      deck: rest,
      pendingCard: drawn,
      pendingFrom: "deck",
      selectableField: candidates,
      selectedFieldCard: undefined,
      phase: "selectFieldCard"
    }
  }

  // 取れない → 場に置いて即ターン終了
  return endTurn({
    ...state,
    deck: rest,
    field: [...state.field, drawn]
  })
}

/**
 * ターン終了処理
 */
export function endTurn(state: GameState): GameState {
  const player = state.turn

  const yaku = evaluateYaku(state.captured[player])
  const currentPoint = yaku.total
  const prevPoint = state.lastYakuPoint[player]

  // ★ 今回のターンで新しい役が増えていない
  if (currentPoint <= prevPoint) {
    return {
      ...state,
      turn: player === "A" ? "B" : "A",
      phase: "play"
    }
  }

  // ★ 新しい役が増えた！
  return {
    ...state,
    phase: "koiKoi",
    lastYakuPoint: {
      ...state.lastYakuPoint,
      [player]: currentPoint
    }
  }
}

export function declareKoiKoi(state: GameState): GameState {
  return {
    ...state,
    koiKoiBy: state.turn,                 // 宣言者を記録
    turn: state.turn === "A" ? "B" : "A", // 相手に手番
    phase: "play"
  }
}

export function finishRound(state: GameState): GameState {
  const yaku = evaluateYaku(state.captured[state.turn])
  const basePoint = yaku.total
  const isSevenUp = basePoint >= 7

  let point = basePoint

  if (state.koiKoiBy) {
    if (state.koiKoiBy !== state.turn) {
      // こいこいした人が負けた
      point *= 2
    }
  }

  if (isSevenUp) {
    point *= 2
  }

  return {
    ...state,
    phase: "roundEnd",
    winner: state.turn,
    roundPoint: point
  }
}
