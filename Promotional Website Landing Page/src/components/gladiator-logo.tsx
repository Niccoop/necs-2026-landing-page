export function GladiatorLogo({ className = "w-16 h-16" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 200 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <defs>
        <linearGradient id="shieldGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" style={{ stopColor: "#22d3ee", stopOpacity: 1 }} />
          <stop offset="50%" style={{ stopColor: "#3b82f6", stopOpacity: 1 }} />
          <stop offset="100%" style={{ stopColor: "#a855f7", stopOpacity: 1 }} />
        </linearGradient>
        <linearGradient id="metalGradient" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" style={{ stopColor: "#334155", stopOpacity: 1 }} />
          <stop offset="50%" style={{ stopColor: "#1e293b", stopOpacity: 1 }} />
          <stop offset="100%" style={{ stopColor: "#0f172a", stopOpacity: 1 }} />
        </linearGradient>
      </defs>
      
      {/* Shield outline - sharp and geometric */}
      <path
        d="M 100 35
           L 145 48
           L 160 52
           C 162 53, 163 55, 163 58
           L 163 105
           C 163 132, 148 153, 100 172
           C 52 153, 37 132, 37 105
           L 37 58
           C 37 55, 38 53, 40 52
           L 55 48
           L 100 35 Z"
        fill="none"
        stroke="url(#shieldGradient)"
        strokeWidth="5"
        strokeLinejoin="miter"
        strokeMiterlimit="10"
      />
      
      {/* Inner shield accent */}
      <path
        d="M 100 42
           L 142 54
           L 156 58
           L 156 105
           C 156 128, 143 146, 100 163
           C 57 146, 44 128, 44 105
           L 44 58
           L 58 54
           L 100 42 Z"
        fill="none"
        stroke="url(#shieldGradient)"
        strokeWidth="1.5"
        opacity="0.4"
      />
      
      {/* Helmet - main body with sharp angles */}
      <path
        d="M 100 60
           L 82 62
           L 75 68
           L 72 82
           L 70 98
           L 70 118
           L 72 128
           L 76 136
           L 83 142
           L 92 145
           L 100 146
           L 108 145
           L 117 142
           L 124 136
           L 128 128
           L 130 118
           L 130 98
           L 128 82
           L 125 68
           L 118 62
           L 100 60 Z"
        fill="url(#metalGradient)"
        stroke="#0f172a"
        strokeWidth="1"
      />
      
      {/* Top crest - sharp blade-like */}
      <path
        d="M 96 60
           L 94 48
           L 96 38
           L 98 34
           L 100 32
           L 102 34
           L 104 38
           L 106 48
           L 104 60
           Z"
        fill="url(#metalGradient)"
        stroke="#0f172a"
        strokeWidth="1"
      />
      
      {/* Face opening - T shape vertical (precise) */}
      <rect
        x="97"
        y="78"
        width="6"
        height="42"
        fill="#0a0a0a"
      />
      
      {/* Face opening - T shape horizontal (precise) */}
      <rect
        x="82"
        y="78"
        width="36"
        height="10"
        fill="#0a0a0a"
      />
      
      {/* Left cheek plate - angular */}
      <path
        d="M 76 96
           L 73 108
           L 72 118
           L 74 126
           L 78 122
           L 78 100
           Z"
        fill="url(#metalGradient)"
        stroke="#0f172a"
        strokeWidth="0.5"
      />
      
      {/* Right cheek plate - angular */}
      <path
        d="M 124 96
           L 127 108
           L 128 118
           L 126 126
           L 122 122
           L 122 100
           Z"
        fill="url(#metalGradient)"
        stroke="#0f172a"
        strokeWidth="0.5"
      />
      
      {/* Brow ridge detail */}
      <line
        x1="82"
        y1="78"
        x2="97"
        y2="78"
        stroke="#64748b"
        strokeWidth="1"
        opacity="0.5"
      />
      <line
        x1="103"
        y1="78"
        x2="118"
        y2="78"
        stroke="#64748b"
        strokeWidth="1"
        opacity="0.5"
      />
      
      {/* Neck guard - sharp edges */}
      <path
        d="M 92 145
           L 88 152
           L 90 155
           L 100 156
           L 110 155
           L 112 152
           L 108 145
           Z"
        fill="url(#metalGradient)"
        stroke="#0f172a"
        strokeWidth="0.5"
      />
      
      {/* Metallic highlight on helmet edge */}
      <path
        d="M 100 60
           L 88 61
           L 80 65"
        stroke="#475569"
        strokeWidth="1"
        opacity="0.6"
        fill="none"
      />
    </svg>
  );
}