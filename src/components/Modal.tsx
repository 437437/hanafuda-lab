// components/Modal.tsx
type Props = {
  open: boolean
  children: React.ReactNode
}

export function Modal({ open, children }: Props) {
  if (!open) return null

  return (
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
          background: "#fff",
          padding: 20,
          borderRadius: 8,
          minWidth: 320,
          maxWidth: 480,
          boxShadow: "0 4px 20px rgba(0,0,0,0.3)"
        }}
      >
        {children}
      </div>
    </div>
  )
}
