export function HeroVisual() {
  return (
    <figure className="relative">
      <div className="relative overflow-hidden border border-border bg-surface/50">
        <div className="absolute inset-0 bg-grid opacity-20" aria-hidden="true" />
        <div
          className="absolute inset-0 bg-[radial-gradient(circle_at_58%_38%,rgb(45_212_255/0.16),transparent_58%)]"
          aria-hidden="true"
        />

        <div className="flex items-center justify-between border-b border-border/70 px-4 py-3 font-mono text-[9px] uppercase tracking-[0.2em] text-muted">
          <span>F3D / Visual 01</span>
          <span className="flex items-center gap-2">
            <span className="size-1.5 bg-accent" aria-hidden="true" />
            Em conceito
          </span>
        </div>

        <svg
          viewBox="0 0 640 560"
          role="img"
          aria-labelledby="hero-visual-title hero-visual-desc"
          className="relative block h-auto w-full"
        >
          <title id="hero-visual-title">
            Ilustração conceitual de uma impressora 3D em operação
          </title>
          <desc id="hero-visual-desc">
            Desenho técnico estilizado de uma impressora 3D produzindo uma peça
            de perfil orgânico, em tons de grafite, ciano e dourado.
          </desc>

          <defs>
            <linearGradient id="hero-object" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#2dd4ff" stopOpacity="0.2" />
              <stop offset="0.55" stopColor="#182127" />
              <stop offset="1" stopColor="#0c1114" />
            </linearGradient>
            <radialGradient id="hero-halo">
              <stop offset="0" stopColor="#2dd4ff" stopOpacity="0.2" />
              <stop offset="1" stopColor="#2dd4ff" stopOpacity="0" />
            </radialGradient>
          </defs>

          <circle cx="320" cy="300" r="216" fill="url(#hero-halo)" />

          <g stroke="#2dd4ff" fill="none" opacity="0.15">
            <circle cx="320" cy="300" r="170" strokeDasharray="2 7" />
            <circle cx="320" cy="300" r="212" opacity="0.5" />
          </g>

          <g fill="none" stroke="#4b5861" strokeWidth="1.6" strokeLinejoin="round">
            <path d="M166 158h308v316H166Z" opacity="0.5" />
            <path d="M190 158v282h260V158" opacity="0.85" />
            <path d="M166 180h308" opacity="0.45" />
            <path d="M206 134h228v24H206Z" opacity="0.5" />
            <path d="M190 440h260" opacity="0.5" />
            <path d="M214 464h212" opacity="0.35" />
          </g>

          <g stroke="#d8b25f" fill="none" opacity="0.55">
            <path d="M166 190v-32h32" />
            <path d="M474 190v-32h-32" />
            <path d="M166 442v32h32" />
            <path d="M474 442v32h-32" />
          </g>

          <g fill="none" stroke="#7a8890" strokeWidth="1.4">
            <path d="M204 262h232" />
            <rect
              x="294"
              y="244"
              width="52"
              height="20"
              fill="#14191d"
              stroke="#7a8890"
            />
            <path d="M320 264v38" />
            <path d="M306 302h28l-14 24Z" fill="#d8b25f" stroke="none" />
            <path d="M300 244v-44h40v44" opacity="0.3" />
          </g>

          <path
            d="m206 450 42 24h144l42-24Z"
            fill="#0b0e10"
            stroke="#333f46"
            strokeWidth="1.3"
          />
          <path d="M206 450h228" stroke="#5a686f" strokeWidth="1.3" />

          <path
            d="M252 450c-9-52 18-98 38-128l30-24 30 24c20 30 47 76 38 128Z"
            fill="url(#hero-object)"
            stroke="#5a6c75"
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
          <ellipse
            cx="320"
            cy="298"
            rx="30"
            ry="8"
            fill="#0e1417"
            stroke="#d8b25f"
            strokeWidth="1.2"
          />

          <g stroke="#2dd4ff" opacity="0.26" strokeWidth="1">
            <path d="M257 412c42 16 84 16 126 0" />
            <path d="M259 386c40 15 80 15 122 0" />
            <path d="M264 360c37 14 74 14 112 0" />
            <path d="M272 334c32 12 64 12 96 0" />
            <path d="M284 314c24 9 48 9 72 0" />
          </g>

          <g
            stroke="#d8b25f"
            strokeWidth="1"
            strokeDasharray="3 5"
            opacity="0.42"
            fill="none"
          >
            <path d="M230 450H128M230 298H128M128 298v152" />
            <path d="M410 450h58M410 298h58M468 298v152" />
          </g>

          <g
            fill="#8d9aa1"
            fontFamily="ui-monospace, monospace"
            fontSize="9"
            letterSpacing="2.4"
          >
            <text x="128" y="374" transform="rotate(-90 128 374)">
              FORMA
            </text>
            <text x="460" y="374" transform="rotate(90 460 374)">
              PROJETO
            </text>
          </g>

          <g fill="none" stroke="#2dd4ff" opacity="0.45">
            <path d="M150 220h-12M150 220v12" />
            <path d="M490 380h12M490 380v-12" />
          </g>
        </svg>

        <div className="flex items-center justify-between border-t border-border/70 px-4 py-3 font-mono text-[9px] uppercase tracking-[0.2em] text-muted">
          <span>Imagem ilustrativa</span>
          <span className="text-gold">Peça conceito</span>
        </div>
      </div>

      <figcaption className="sr-only">
        Ilustração conceitual de impressão 3D. O catálogo real terá fotos e
        renders oficiais dos produtos.
      </figcaption>
    </figure>
  );
}
