import { useEffect, useState } from "react"
import WhiteCard from "../WhiteCard"

export default function Page1Typing({ next }) {
  const text = "WILL YOU BE MY VALENTINE 💕"
  const [display, setDisplay] = useState("")

  useEffect(() => {
    let i = 0
    const timer = setInterval(() => {
      setDisplay(text.slice(0, i))
      i++
      if (i > text.length) clearInterval(timer)
    }, 120)
    return () => clearInterval(timer)
  }, [])

  return (
    <WhiteCard>
      <h1>{display}</h1>
      <button onClick={next}>Continue 💖</button>
    </WhiteCard>
  )
}
