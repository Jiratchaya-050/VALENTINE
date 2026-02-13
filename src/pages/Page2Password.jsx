import { useState } from "react"

export default function Page2Password({ next }) {
    const [code, setCode] = useState("")

    const addNumber = (num) => {
        if (code.length < 4) setCode(code + num)
    }

    const removeNumber = () => {
        setCode(code.slice(0, -1))
    }

    const confirm = () => {
        if (code === "1810") {
            next()
        } else {
            setCode("")
            alert("รหัสไม่ถูกน้า 💔")
        }
    }

    return (
        <div className="page">
            <div className="pin-card">
                
                <div className="lock-icon">🔒</div>
                <h2>กรอกรหัสผ่าน</h2>
                <p className="hint">คำใบ้ : วันครบ.... อะไร๊ 💌</p>

                {/* ช่องรหัส */}
                <div className="pin-dots">
                    {[0, 1, 2, 3].map((i) => (
                        <div key={i} className={`dot ${code[i] ? "filled" : ""}`} />
                    ))}
                </div>

                {/* แป้นตัวเลข */}
                <div className="keypad">
                    {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => (
                        <button key={n} onClick={() => addNumber(n.toString())}>
                            {n}
                        </button>
                    ))}

                    <button className="action" onClick={removeNumber}>ลบ</button>
                    <button onClick={() => addNumber("0")}>0</button>
                    <button className="confirm" onClick={confirm}>ยืนยัน</button>
                </div>

            </div>
        </div>
    )
}
