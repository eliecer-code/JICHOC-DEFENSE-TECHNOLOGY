export function FallbackScene2D({
  title,
  subtitle,
}: {
  title: string;
  subtitle: string;
}) {
  return (
    <div className="stage-2d-fallback" role="img" aria-label={`Alternativa vectorial: ${title}`}>
      <svg viewBox="0 0 880 460" width="100%" style={{ maxWidth: 820 }}>
        <defs>
          <radialGradient id="jichocGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#3185B9" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#080F1C" stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle cx="440" cy="230" r="210" fill="url(#jichocGlow)" />
        {[170, 128, 86].map((r, idx) => (
          <ellipse
            key={r}
            cx="440"
            cy="230"
            rx={r * 1.45}
            ry={r * 0.78}
            fill="none"
            stroke="#83B8D8"
            strokeOpacity={0.22 + idx * 0.16}
            strokeWidth="1.3"
            strokeDasharray={idx === 1 ? '6 5' : undefined}
          />
        ))}
        <polygon
          points="440,158 504,196 504,264 440,302 376,264 376,196"
          fill="#142638"
          stroke="#83B8D8"
          strokeWidth="1.8"
        />
        <text
          x="440"
          y="225"
          textAnchor="middle"
          fill="#F4F6F8"
          fontFamily="Sora, sans-serif"
          fontSize="18"
          fontWeight="600"
        >
          {title}
        </text>
        <text
          x="440"
          y="250"
          textAnchor="middle"
          fill="#83B8D8"
          fontFamily="Manrope, sans-serif"
          fontSize="13.5"
        >
          {subtitle}
        </text>
      </svg>
    </div>
  );
}
