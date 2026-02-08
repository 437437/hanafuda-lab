export function KoiKoiPanel({
  onFinish,
  onContinue
}: {
  onFinish: () => void
  onContinue: () => void
}) {
  return (
    <div>
      <button onClick={onFinish}>あがる</button>
      <button onClick={onContinue}>こいこい</button>
    </div>
  )
}
