export default function Modal({ show, onClose, title, children }) {
    if (!show) return null

    return (
        <div className="modal-backdrop">
            <div className="modal-box">
                <h2>{title}</h2>
                <div className="modal-content">{children}</div>
                <button className="close-btn" onClick={onClose}>
                    Close 💗
                </button>
            </div>
        </div>
    )
}
