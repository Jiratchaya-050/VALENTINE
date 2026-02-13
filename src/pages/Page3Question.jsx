import { useState } from "react"

export default function Page3Question({ next }) {
    const [pos, setPos] = useState({ x: 0, y: 0 })
    const [tease, setTease] = useState("")

    const teaseTexts = [
        "แน่ใจเหรอ 😜",
        "หนีไม่พ้นหรอก 💕",
        "กด Yes เถอะน้า~ 🥺",
        "No ไม่ได้จริง ๆ 😆",
        "ใจร้ายยย 💔",
    ]

    const onNoClick = () => {
        // ปุ่มหนีทันที
        setPos({
            x: Math.random() * 240 - 120,
            y: Math.random() * 200 - 100,
        })

        // ข้อความขึ้นทันที
        const randomText =
            teaseTexts[Math.floor(Math.random() * teaseTexts.length)]
        setTease(randomText)
    }

    return (
        <div className="page cute-page">
            <h2 className="cute-text">
                เค้ามีอะไรจะบอก… <br />
                อยากรู้ไหมน้า~~~ 💕
            </h2>

            <div className="circle-wrap">
                <img
                    src="/photo.jpg"
                    className="circle-img"
                    alt="memory"
                />
            </div>

            {tease && <div className="tease-text">{tease}</div>}

            <div className="btn-group">
                <button className="yes-btn" onClick={next}>
                    Yes 💖
                </button>

                <button
                    className="no-btn"
                    style={{ transform: `translate(${pos.x}px, ${pos.y}px)` }}
                    onClick={onNoClick}
                >
                    No 😜
                </button>
            </div>
        </div>
    )
}
