import type { Context } from "../engine/types"

export function DebugPanel({ ctx }: { ctx: Context }) {
  return (
    <div>
      <h3>Debug</h3>
      <pre>{JSON.stringify(ctx, null, 2)}</pre>
    </div>
  )
}
