import type { Context, Yaku } from "../engine/types"

export const YAKU_LIST: Yaku[] = [
  // ───── 光系 ─────
  {
    id: "hikari",
    name: "光系",
    check: ({ count, flags }: Context) => {
      if (count.光 === 5) return { name: "五光", point: 10 }
      if (count.光 === 4 && !flags.雨) return { name: "四光", point: 8 }
      if (count.光 === 4 && flags.雨) return { name: "雨入り四光", point: 7 }
      if (count.光 === 3 && !flags.雨) return { name: "三光", point: 5 }
      return null
    }
  },

  // ───── 一杯系 ─────
  {
    id: "hanami",
    name: "花見で一杯",
    check: ({ flags }) =>
      flags.花見 && flags.盃 ? { name: "花見で一杯", point: 5 } : null
  },
  {
    id: "tsukimi",
    name: "月見で一杯",
    check: ({ flags }) =>
      flags.月見 && flags.盃 ? { name: "月見で一杯", point: 5 } : null
  },

  // ───── タネ系 ─────
  {
    id: "inoshikacho",
    name: "猪鹿蝶",
    check: ({ flags, count }) =>
      flags.猪 && flags.鹿 && flags.蝶
        ? {
            name: "猪鹿蝶",
            point: 5 + Math.max(0, count.タネ - 3)
          }
        : null
  },

  {
    id: "tane",
    name: "タネ",
    check: ({ count }) =>
      count.タネ >= 5
        ? { name: "タネ", point: 1 + (count.タネ - 5) }
        : null
  },

  // ───── 短冊系（ここが本命） ─────

  // 赤短＋青短 両成立
  {
    id: "akatan_aotan",
    name: "赤短・青短",
    check: ({ kindCount, count }) => {
      const ak = kindCount.赤短 ?? 0
      const ao = kindCount.青短 ?? 0
      if (ak < 3 || ao < 3) return null

      const extraTan = count.タン - ak - ao

      return {
        name: "赤短・青短",
        point: 10 + Math.max(0, extraTan)
      }
    }
  },

  // 赤短のみ（青短3未満）
  {
    id: "akatan",
    name: "赤短",
    check: ({ kindCount, count }) => {
      const ak = kindCount.赤短 ?? 0
      const ao = kindCount.青短 ?? 0
      if (ak < 3 || ao >= 3) return null

      const extraTan = count.タン - ak

      return {
        name: "赤短",
        point: 5 + Math.max(0, extraTan)
      }
    }
  },

  // 青短のみ（赤短3未満）
  {
    id: "aotan",
    name: "青短",
    check: ({ kindCount, count }) => {
      const ak = kindCount.赤短 ?? 0
      const ao = kindCount.青短 ?? 0
      if (ao < 3 || ak >= 3) return null

      const extraTan = count.タン - ao

      return {
        name: "青短",
        point: 5 + Math.max(0, extraTan)
      }
    }
  },

  // タン役
  {
    id: "tan",
    name: "タン",
    check: ({ count }) =>
      count.タン >= 5
        ? { name: "タン", point: 1 + (count.タン - 5) }
        : null
  },

  // ───── カス ─────
  {
    id: "kasu",
    name: "カス",
    check: ({ count }) =>
      count.カス >= 10
        ? { name: "カス", point: 1 + (count.カス - 10) }
        : null
  }
]
