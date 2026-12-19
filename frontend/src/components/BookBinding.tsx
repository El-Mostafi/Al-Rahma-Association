import { SITE_NAME } from "../constants";

const outline = "M0 .048 C.21 -.026 .55 .019 .991 .019 Q1 .019 1 .028 L1 .955 Q1 .964 .99 .964 C.59 .964 .27 .918 0 .995Z";

// The silhouette is shared by the printed surface and the visible page edges.
export function BookSilhouette() {
  return (
    <svg width="0" height="0" className="absolute" aria-hidden="true" focusable="false">
      <defs>
        <clipPath id="sheet-right" clipPathUnits="objectBoundingBox">
          <path d={outline} />
        </clipPath>
        <clipPath id="sheet-left" clipPathUnits="objectBoundingBox">
          <path transform="translate(1 0) scale(-1 1)" d={outline} />
        </clipPath>
      </defs>
    </svg>
  );
}

export function Binding() {
  return (
    <svg className="binding" aria-hidden="true" viewBox="0 0 1 1" preserveAspectRatio="none">
      <rect x="0" y=".04" width="1.029" height=".964" rx=".012" fill="#082921" stroke="#9b7133" strokeWidth=".003" />
      <rect x="0" y=".035" width="1.027" height=".956" rx=".009" fill="#1a483b" />
      {Array.from({ length: 10 }, (_, i) => (
        <path key={i} d={outline} transform={`translate(0 ${.0032 * (10-i)}) scale(${1 + .0019 * (10-i)} .991)`}
          fill={i % 2 ? "#f6e8cc" : "#d8c398"} stroke="#a49166" strokeWidth=".0012" />
      ))}
    </svg>
  );
}

export function FrontCover() {
  return (
    <div className="book-cover" aria-hidden="true">
      <div>
        <svg viewBox="0 0 64 56" fill="none" aria-hidden="true">
          <g stroke="currentColor" strokeWidth="1.75" strokeLinejoin="round" strokeLinecap="round">
            <path d="M32 42c-6-6-13-8-23-9V14c10 0 17 3 23 10 6-7 13-10 23-10v19c-10 1-17 3-23 9Z" />
            <path d="M32 24v18M9 39c10 0 16 3 23 7 7-4 13-7 23-7" />
          </g>
          <path d="M32 8l3.2 4.5L32 17l-3.2-4.5Z" fill="currentColor" />
        </svg>
        <p>{SITE_NAME}</p>
      </div>
    </div>
  );
}
