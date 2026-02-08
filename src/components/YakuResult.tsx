import type { YakuResult as Result } from "../engine/types"

export function YakuResult({ result }: { result: Result[] }) {
  return (
    <div>
      <h3>成立役</h3>
      {result.length === 0 && <p>なし</p>}
      <ul>
        {result.map((r, i) => (
          <li key={i}>
            {r.name}（{r.point}点）
          </li>
        ))}
      </ul>
    </div>
  )
}
