import React from 'react';

export default function BeltKnotLogo({ className = 'w-64 h-36' }) {
  return (
    <div className={`relative inline-flex items-center justify-center select-none ${className}`}>
      <svg
        viewBox="0 0 320 160"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full overflow-visible"
        aria-label="Faixa de Jiu-Jitsu Arte Suave"
      >
        <defs>
          {/* Animated sweeping shine gradient for the belt lines */}
          <linearGradient id="beltGoldShine" x1="-80%" y1="0%" x2="20%" y2="100%">
            <stop offset="0%" stopColor="#c8a86b" stopOpacity="0" />
            <stop offset="40%" stopColor="#eab308" stopOpacity="0.4" />
            <stop offset="50%" stopColor="#ffffff" stopOpacity="1" />
            <stop offset="60%" stopColor="#fde68a" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#c8a86b" stopOpacity="0" />
            <animate
              attributeName="x1"
              values="-100%;160%"
              dur="3.6s"
              repeatCount="indefinite"
            />
            <animate
              attributeName="x2"
              values="0%;260%"
              dur="3.6s"
              repeatCount="indefinite"
            />
          </linearGradient>

          {/* Soft glow filter for the traveling shine */}
          <filter id="beltSoftGlow" x="-25%" y="-25%" width="150%" height="150%">
            <feGaussianBlur stdDeviation="2.4" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* === LAYER 1: EXACT BELT GEOMETRY (with clean #09090b fills for 3D overlap) === */}
        <g strokeLinecap="round" strokeLinejoin="round" className="belt-line-draw">
          {/* 1. Back top oval waist band (with signature tiny top center gap) */}
          <path
            d="M 154 22 C 102 22, 64 32, 64 45"
            stroke="#c8a86b"
            strokeWidth="3"
          />
          <path
            d="M 166 22 C 218 22, 256 32, 256 45"
            stroke="#c8a86b"
            strokeWidth="3"
          />

          {/* 2. Left waist side & lower front curve (gold) */}
          <path
            d="M 64 45 L 64 68 C 64 78, 80 85, 106 90"
            stroke="#c8a86b"
            strokeWidth="3"
          />
          {/* Left waist upper front curve */}
          <path
            d="M 64 45 C 64 56, 94 64, 134 67"
            stroke="#c8a86b"
            strokeWidth="3"
          />

          {/* 3. Right waist side & lower front curve (crisp white highlight like reference) */}
          <path
            d="M 256 45 C 256 56, 226 64, 184 67"
            stroke="#c8a86b"
            strokeWidth="3"
          />
          <path
            d="M 256 45 L 256 68 C 256 78, 240 85, 214 90"
            stroke="#f4f4f5"
            strokeWidth="3"
          />

          {/* 4. Right hanging tail (emerging from knot down-right, gold) */}
          <path
            d="M 183 72 L 254 116 L 241 138 L 176 97 Z"
            fill="#09090b"
            stroke="#c8a86b"
            strokeWidth="3"
          />

          {/* Degree stripes on right tail (white & gold bars) */}
          <path d="M 210 89 L 197 111" stroke="#f4f4f5" strokeWidth="3" />
          <path d="M 217 93 L 204 115" stroke="#c8a86b" strokeWidth="2.6" />
          <path d="M 231 102 L 218 124" stroke="#c8a86b" strokeWidth="2.6" />
          <path d="M 238 106 L 225 128" stroke="#f4f4f5" strokeWidth="3" />

          {/* 5. Left inner knot fold (underneath left tail & white wrap) */}
          <path
            d="M 134 67 C 142 56, 152 52, 160 55 L 172 64 L 166 104 C 156 111, 144 108, 134 98 Z"
            fill="#09090b"
            stroke="#c8a86b"
            strokeWidth="3"
          />

          {/* 6. Left hanging tail (angled straight down-left, overlapping waist band) */}
          <path
            d="M 148 67 L 66 116 L 79 138 L 162 88 Z"
            fill="#09090b"
            stroke="#c8a86b"
            strokeWidth="3"
          />

          {/* 7. Diagonal inner fold line across center knot */}
          <path
            d="M 140 64 L 165 82"
            stroke="#c8a86b"
            strokeWidth="3"
          />

          {/* 8. Right outer knot wrap (crisp white vertical curved wrap in front) */}
          <path
            d="M 161 54 C 175 56, 185 65, 185 78 L 185 93 C 185 103, 175 110, 160 111 C 166 101, 167 66, 161 54 Z"
            fill="#09090b"
            stroke="#f4f4f5"
            strokeWidth="3.2"
          />
        </g>

        {/* === LAYER 2: CONTINUOUS SWEEPING SHINE OVER ALL BELT LINES === */}
        <g
          stroke="url(#beltGoldShine)"
          strokeWidth="3.4"
          strokeLinecap="round"
          strokeLinejoin="round"
          filter="url(#beltSoftGlow)"
          className="pointer-events-none"
        >
          <path d="M 154 22 C 102 22, 64 32, 64 45 C 64 56, 94 64, 134 67" />
          <path d="M 166 22 C 218 22, 256 32, 256 45 C 256 56, 226 64, 184 67" />
          <path d="M 64 45 L 64 68 C 64 78, 80 85, 106 90" />
          <path d="M 256 45 L 256 68 C 256 78, 240 85, 214 90" />
          <path d="M 148 67 L 66 116 L 79 138 L 162 88" />
          <path d="M 183 72 L 254 116 L 241 138 L 176 97" />
          <path d="M 161 54 C 175 56, 185 65, 185 78 L 185 93 C 185 103, 175 110, 160 111 C 166 101, 167 66, 161 54 Z" />
          <path d="M 210 89 L 197 111" />
          <path d="M 238 106 L 225 128" />
        </g>

        {/* === LAYER 3: SUBTLE TRAVELING LIGHT SPARK ALONG THE CONTOUR === */}
        <path
          d="M 154 22 C 102 22, 64 32, 64 45 C 64 56, 94 64, 134 67 L 66 116 L 79 138 L 162 88"
          stroke="#ffffff"
          strokeWidth="2.4"
          strokeLinecap="round"
          filter="url(#beltSoftGlow)"
          className="belt-spark-trace"
          opacity="0.9"
        />
        <path
          d="M 166 22 C 218 22, 256 32, 256 45 C 256 56, 226 64, 184 67 L 254 116 L 241 138 L 176 97"
          stroke="#fde68a"
          strokeWidth="2.2"
          strokeLinecap="round"
          filter="url(#beltSoftGlow)"
          className="belt-spark-trace-delayed"
          opacity="0.85"
        />
      </svg>
    </div>
  );
}
