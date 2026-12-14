import React from "react";

export function SnowflakeSvg({ className = "w-16 h-16" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <g stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round">
        <line x1="50" y1="8" x2="50" y2="92" />
        <line x1="13.6" y1="29" x2="86.4" y2="71" />
        <line x1="86.4" y1="29" x2="13.6" y2="71" />
        {/* Branch tips */}
        <polyline points="41,18 50,27 59,18" />
        <polyline points="41,82 50,73 59,82" />
        <polyline points="20,38 30,38 25,28" />
        <polyline points="80,62 70,62 75,72" />
        <polyline points="75,28 70,38 80,38" />
        <polyline points="25,72 30,62 20,62" />
        {/* Inner hexagon */}
        <polygon points="50,35 63,42.5 63,57.5 50,65 37,57.5 37,42.5" strokeWidth="2.5" />
      </g>
    </svg>
  );
}

export function StarSvg({ className = "w-8 h-8" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path d="M20 2L24.8 14.2L38 15.2L27.8 23.8L31 36.8L20 29.6L9 36.8L12.2 23.8L2 15.2L15.2 14.2L20 2Z" />
    </svg>
  );
}

export function ChristmasTreeIllustration({ className = "w-full h-auto" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 360 480"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Top Star */}
      <path
        d="M202 18L211 42L236 44L217 60L223 85L202 71L181 85L187 60L168 44L193 42L202 18Z"
        fill="#FCE1A6"
        stroke="#F6C87A"
        strokeWidth="3"
        strokeLinejoin="round"
      />

      {/* Tree Layers */}
      <path
        d="M202 74L135 162L162 156L105 245L140 236L70 335L115 324L45 438L350 438L285 325L320 332L255 235L290 242L236 156L262 162L202 74Z"
        fill="#2E7D67"
      />
      {/* Darker shading layer for depth */}
      <path
        d="M202 74L262 162L236 156L290 242L255 235L320 332L285 325L350 438L202 438V74Z"
        fill="#256B58"
        opacity="0.45"
      />

      {/* Garland Strings */}
      <path
        d="M150 160C185 190 235 190 265 170"
        stroke="#B8D8D8"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <path
        d="M112 248C165 288 245 288 295 256"
        stroke="#B8D8D8"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <path
        d="M78 342C148 392 258 392 325 352"
        stroke="#B8D8D8"
        strokeWidth="3"
        strokeLinecap="round"
      />

      {/* Warm Glowing Ornaments / Lights */}
      <circle cx="168" cy="176" r="8" fill="#FCE1A6" />
      <circle cx="212" cy="184" r="9" fill="#FFD275" />
      <circle cx="250" cy="178" r="7.5" fill="#FCE1A6" />

      <circle cx="132" cy="264" r="9" fill="#FFD275" />
      <circle cx="188" cy="280" r="10" fill="#FCE1A6" />
      <circle cx="244" cy="276" r="8.5" fill="#FFD275" />
      <circle cx="282" cy="262" r="8" fill="#FCE1A6" />

      <circle cx="102" cy="360" r="9.5" fill="#FCE1A6" />
      <circle cx="164" cy="380" r="10.5" fill="#FFD275" />
      <circle cx="232" cy="382" r="10" fill="#FCE1A6" />
      <circle cx="294" cy="366" r="9" fill="#FFD275" />

      {/* Snow patches on branches */}
      <path
        d="M178 102C186 96 196 104 190 116C184 126 172 124 172 114C172 108 174 104 178 102Z"
        fill="#FFFFFF"
        opacity="0.92"
      />
      <path
        d="M235 148C246 144 256 154 250 164C244 172 232 168 230 158C229 152 231 149 235 148Z"
        fill="#FFFFFF"
        opacity="0.9"
      />
      <path
        d="M126 218C138 212 150 222 142 234C135 244 120 238 120 228C120 223 122 220 126 218Z"
        fill="#FFFFFF"
        opacity="0.9"
      />
      <path
        d="M262 296C276 290 290 302 282 314C274 324 256 318 256 306C256 301 258 298 262 296Z"
        fill="#FFFFFF"
        opacity="0.92"
      />
      <path
        d="M74 398C88 390 104 402 96 416C88 426 68 420 68 408C68 403 70 400 74 398Z"
        fill="#FFFFFF"
        opacity="0.92"
      />
      <path
        d="M296 404C312 396 328 408 320 422C312 432 292 426 292 414C292 409 294 406 296 404Z"
        fill="#FFFFFF"
        opacity="0.9"
      />
    </svg>
  );
}
