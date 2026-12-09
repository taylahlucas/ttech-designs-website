function PhoneShot({ src, alt }) {
  return (
    <article className="phone">
      <div className="phone-screen">
        <img src={src} alt={alt} />
      </div>
    </article>
  );
}

export function Phones({ compact = false }) {
  return (
    <div className={compact ? "phone-pair compact" : "phone-pair"}>
      <div className="phone-glow" />
      <div className="phone-slot back">
        <PhoneShot
          src="/screenshots/achievements.png"
          alt="Achievements in Completionist, with overall progress and category breakdowns"
        />
      </div>
      <div className="phone-slot front">
        <PhoneShot
          src="/screenshots/progress.png"
          alt="In-game progress tracking in Completionist, showing a quest list"
        />
      </div>
    </div>
  );
}
