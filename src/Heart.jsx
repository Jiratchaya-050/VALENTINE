export default function Heart() {
  return (
    <>
      {[...Array(30)].map((_, i) => (
        <div
          key={i}
          className="heart"
          style={{
            left: `${Math.random() * 100}vw`,
            animationDelay: `${Math.random() * 6}s`,
            fontSize: `${14 + Math.random() * 30}px`,
          }}
        >
          💗
        </div>
      ))}
    </>
  )
}
