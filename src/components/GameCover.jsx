export default function GameCover({ game, className = '' }) {
  if (game.cover) {
    return (
      <img
        src={game.cover}
        alt={`${game.title} artwork`}
        loading="lazy"
        className={`w-full object-cover ${className}`}
      />
    )
  }

  // Asli artwork na ho to ye bold typographic placeholder dikhta hai
  return (
    <div
      role="img"
      aria-label={`${game.title} artwork placeholder`}
      className={`pixel-grid relative flex items-end overflow-hidden p-6 ${className}`}
      style={{
        background: `linear-gradient(145deg, ${game.accent} 0%, #4c1d95 60%, #0f0a1f 100%)`,
      }}
    >
      <div className="absolute right-6 top-6 grid grid-cols-2 gap-1.5" aria-hidden="true">
        {[0, 1, 2, 3].map((i) => (
          <span key={i} className="h-4 w-4 rounded-[4px] bg-white" style={{ opacity: 1 - i * 0.22 }} />
        ))}
      </div>
      <span className="relative font-display text-3xl font-extrabold leading-none text-white sm:text-4xl">
        {game.title}
      </span>
    </div>
  )
}