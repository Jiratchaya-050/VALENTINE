    export default function Page4Memories({ next }) {
        return (
            <div className="page">
                <h2>ปีที่แล้ว… 💞</h2>

                <div className="single-memory">
                    <h3>เดือนแห่งความทรงจำของเรา 🤍</h3>

                    <img
                        src="/m1.jpg"   // เปลี่ยนเป็นรูปเดือนนั้น
                        alt="last year memory"
                        className="single-img"
                    />

                    <p className="memory-text">
                        วันนี้เมื่อปีที่แล้วนะอ้วน
                        และยังเป็นความทรงจำของเราสองคน <br />
                        เค้ารักเบบี๋ที่สุด 💗
                    </p>
                </div>

                <button onClick={next}>Next 💗</button>
            </div>
        )
    }
