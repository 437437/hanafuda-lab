// src/App.tsx
import { BrowserRouter, Routes, Route, Link } from "react-router-dom"
import { Playground } from "./pages/Playground"
import { Learning } from "./pages/Learning"

export function App() {
  return (
    <BrowserRouter>
      <nav style={{ padding: 8 }}>
        <Link to="/" style={{ marginRight: 12 }}>Play</Link>
        <Link to="/learning">Learning</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Playground />} />
        <Route path="/learning" element={<Learning />} />
      </Routes>
    </BrowserRouter>
  )
}
