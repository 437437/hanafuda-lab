// src/data/cards.ts
import rawCards from "./cards.json"
import type { Card } from "../engine/types"

export const cards: Card[] = rawCards as Card[]
