import { useState } from "react"
import Page1Typing from "./pages/Page1Typing"
import Page2Password from "./pages/Page2Password"
import Page3Question from "./pages/Page3Question"
import Page4Memories from "./pages/Page4Memories"
import Page5Surprise from "./pages/Page5Surprise"
import Page6Media from "./pages/Page6Media"
import Page7Final from "./pages/Page7Final"
import Heart from "./Heart"

export default function App() {
  const [page, setPage] = useState(1)

  return (
    <div className="container">
      <Heart />
      {page === 1 && <Page1Typing next={() => setPage(2)} />}
      {page === 2 && <Page2Password next={() => setPage(3)} />}
      {page === 3 && <Page3Question next={() => setPage(4)} />}
      {page === 4 && <Page4Memories next={() => setPage(5)} />}
      {page === 5 && <Page5Surprise next={() => setPage(6)} />}
      {page === 6 && <Page6Media next={() => setPage(7)} />}
      {page === 7 && <Page7Final />}
    </div>
  )
}
