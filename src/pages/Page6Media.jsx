import { useRef, useState } from "react"

export default function Page6Media({ next }) {
  const videoRef = useRef(null)
  const audioRef = useRef(null)
  const [playing, setPlaying] = useState(false)

  const play = () => {
    videoRef.current.play()
    audioRef.current.play()
    setPlaying(true)
  }

  const stop = () => {
    videoRef.current.pause()
    audioRef.current.pause()
    next()
  }

  return (
    <div className="page">
      <div className="media-card"> {/* 👈 การ์ดเฉพาะหน้านี้ */}

        <h2>Our Song & Video 🎶</h2>
        <br />

        <div className={`media-frame ${playing ? "glow" : ""}`}>
          <video
            ref={videoRef}
            src="/video.mp4"
            loop
            playsInline
            className="media-video"
          />
        </div>

        <audio ref={audioRef} src="/song.mp3" loop />

        {!playing && (
          <button className="big" onClick={play}>
            ▶ Play 💕
          </button>
        )}

        {playing && (
          <button className="big" onClick={stop}>
            Continue 💗
          </button>
        )}

      </div>
    </div>
  )
}
