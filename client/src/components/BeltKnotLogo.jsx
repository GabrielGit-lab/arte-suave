import React from 'react';

export default function BeltKnotLogo({ className = 'w-56 h-32' }) {
  return (
    <div className={`relative inline-flex items-center justify-center select-none ${className}`}>
      <svg
        viewBox="0 0 320 180"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full overflow-visible"
        aria-label="Nó de Faixa de Jiu-Jitsu Arte Suave"
      >
        <defs>
          {/* Base metallic warm-gold / white gradient for the crisp strokes */}
          <linearGradient id="beltBaseGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#d4d4d8" stopOpacity="0.45" />
            <stop offset="28%" stopColor="#f59e0b" stopOpacity="0.95" />
            <stop offset="50%" stopColor="#fef3c7" stopOpacity="1" />
            <stop offset="72%" stopColor="#f59e0b" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#d4d4d8" stopOpacity="0.45" />
          </linearGradient>

          {/* Animated sweeping shine gradient across the belt lines */}
          <linearGradient id="beltShineGrad" x1="-60%" y1="0%" x2="40%" y2="100%">
            <stop offset="0%" stopColor="#f59e0b" stopOpacity="0" />
            <stop offset="38%" stopColor="#fbbf24" stopOpacity="0.35" />
            <stop offset="50%" stopColor="#ffffff" stopOpacity="1" />
            <stop offset="62%" stopColor="#fde68a" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#f59e0b" stopOpacity="0" />
            <animate
              attributeName="x1"
              values="-100%;140%"
              dur="3.4s"
              repeatCount="indefinite"
            />
            <animate
              attributeName="x2"
              values="0%;240%"
              dur="3.4s"
              repeatCount="indefinite"
            />
          </linearGradient>

          {/* Subtle golden glow filter for the shine layer */}
          <filter id="beltGlowFilter" x="-25%" y="-25%" width="150%" height="150%">
            <feGaussianBlur stdDeviation="2.6" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          {/* Reusable geometry of the BJJ belt knot */}
          <g id="bjjBeltPaths" strokeLinecap="round" strokeLinejoin="round">
            {/* Left waist strap */}
            <path d="M 18 68 C 58 68, 92 66, 126 63" />
            <path d="M 28 84 C 66 84, 98 83, 128 82" />
            {/* Left strap subtle stitch line */}
            <path d="M 38 76 C 72 76, 98 75, 124 73" strokeOpacity="0.45" strokeDasharray="3 5" />

            {/* Right waist strap */}
            <path d="M 302 68 C 262 68, 228 66, 194 63" />
            <path d="M 292 84 C 254 84, 222 83, 192 82" />
            {/* Right strap subtle stitch line */}
            <path d="M 282 76 C 248 76, 222 75, 196 73" strokeOpacity="0.45" strokeDasharray="3 5" />

            {/* Central BJJ Knot — Outer contour */}
            <path d="M 126 60 C 136 48, 184 48, 194 60 C 202 70, 200 84, 190 92 C 176 102, 144 102, 130 92 C 120 84, 118 70, 126 60 Z" />
            {/* Knot diagonal overlap folds (classic Judo/BJJ knot fold) */}
            <path d="M 130 62 C 148 70, 168 78, 188 90" />
            <path d="M 190 62 C 174 69, 158 75, 148 80" />
            <path d="M 136 56 C 152 62, 172 68, 192 78" strokeOpacity="0.65" />

            {/* Left hanging tail */}
            <path d="M 140 94 C 132 114, 116 138, 92 158 L 114 166 C 134 146, 148 122, 156 98" />
            {/* Left tail center fold/stitch */}
            <path d="M 148 96 C 138 118, 124 140, 104 160" strokeOpacity="0.5" strokeDasharray="3 5" />

            {/* Right hanging tail */}
            <path d="M 180 94 C 188 114, 204 138, 228 158 L 206 166 C 186 146, 172 122, 164 98" />
            {/* Right tail center fold/stitch */}
            <path d="M 172 96 C 182 118, 196 140, 216 160" strokeOpacity="0.5" strokeDasharray="3 5" />

            {/* Degree bar (Ponteira) detail on right tail */}
            <path d="M 194 138 L 213 130" strokeOpacity="0.85" />
            <path d="M 203 154 L 222 146" strokeOpacity="0.85" />
            {/* Subtle stripes on the bar */}
            <path d="M 197 143 L 216 135" strokeOpacity="0.55" />
            <path d="M 200 148 L 219 140" strokeOpacity="0.55" />
          </g>
        </defs>

        {/* Layer 1: Base fine-line drawing with smooth intro draw-in */}
        <use
          href="#bjjBeltPaths"
          stroke="url(#beltBaseGrad)"
          strokeWidth="1.9"
          className="belt-line-draw"
        />

        {/* Layer 2: Continuous sweeping shine glow over the exact same lines */}
        <use
          href="#bjjBeltPaths"
          stroke="url(#beltShineGrad)"
          strokeWidth="2.4"
          filter="url(#beltGlowFilter)"
          className="belt-line-shine"
        />

        {/* Layer 3: Traveling spark trace along the knot & tails */}
        <path
          d="M 18 68 C 58 68, 92 66, 126 63 C 136 48, 184 48, 194 60 C 202 70, 200 84, 190 92 C 176 102, 144 102, 130 92 C 132 114, 116 138, 92 158"
          stroke="#ffffff"
          strokeWidth="2"
          strokeLinecap="round"
          filter="url(#beltGlowFilter)"
          className="belt-spark-trace"
          opacity="0.9"
        />
        <path
          d="M 302 68 C 262 68, 228 66, 194 63 C 174 69, 158 75, 148 80 C 164 98, 186 146, 206 166 L 228 158"
          stroke="#fde68a"
          strokeWidth="1.8"
          strokeLinecap="round"
          filter="url(#beltGlowFilter)"
          className="belt-spark-trace-delayed"
          opacity="0.85"
        />
      </svg>
    </div>
  );
}
