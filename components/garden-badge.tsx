import { useId } from "react";
import { cn } from "@/lib/utils";

/** Garden badge mark: a robin and a radish inside a leaf-green ring. Hand-built SVG. */
export function GardenBadge({ className }: { className?: string }) {
  const clipId = "rr-badge-" + useId().replace(/:/g, "");
  return (
    <svg className={cn("shrink-0", className)} viewBox="0 0 120 120" aria-hidden="true" focusable="false">
<defs>
    <clipPath id={clipId}><circle cx="60" cy="60" r="51"/></clipPath>
  </defs>
  <circle cx="60" cy="60" r="57" fill="#fff8ea" stroke="#3f9a45" strokeWidth="6"/>
  <circle cx="60" cy="60" r="50.5" fill="none" stroke="#e8623a" strokeWidth="1.6" strokeDasharray="0.1 5" strokeLinecap="round"/>
  <g clipPath={"url(#"+clipId+")"}>
    <path d="M14 86 C34 82 86 82 106 86 L106 112 L14 112 Z" fill="#e3f3d8"/>
    <path d="M20 86.5 C40 83 80 83 100 86.5" fill="none" stroke="#3f9a45" strokeWidth="2.2" strokeLinecap="round"/>
    <g>
      <path d="M28 58 L11 49 C10 48.5 10.5 51.5 12.5 54 L7.5 55.5 C11 59 17 64 27 67 Z" fill="#5b4d3f"/>
      <path d="M24 64 C22 52 32 44 44 45 C52 45.5 58 50 60 57 C62 66 58 76 49 80 C38 84 25 78 24 64 Z" fill="#7d6c5a"/>
      <path d="M27 60 C30 52 40 49 49 52 C44 57 38 63 33 72 C29 69 27 65 27 60 Z" fill="#665747"/>
      <path d="M33 62 C37 59 41 57 45 56" stroke="#8f7e6b" strokeWidth="1.4" strokeLinecap="round" fill="none"/>
      <path d="M44 80 C53 79 60 72 60.5 62 C60.7 56 59 51 56 48 C58 57 55 70 44 80 Z" fill="#e8623a"/>
      <path d="M47 79 C55 75 59 68 59.5 60 C58 69 53 75 47 79 Z" fill="#f28a55" opacity="0.8"/>
      <circle cx="55" cy="42" r="12.5" fill="#7d6c5a"/>
      <path d="M56 30 C66 31 69 39 67 46 C65.5 52 60 56 55 54 C62 49 62 37 56 30 Z" fill="#e8623a"/>
      <path d="M52 53 C58 58 61 66 60 73 C57 66 54 59 50 55 Z" fill="#e8623a"/>
      <circle cx="60.5" cy="40" r="2.6" fill="#23301f"/>
      <circle cx="61.4" cy="39.1" r="0.9" fill="#ffffff"/>
      <path d="M67 42.5 L76 45 L67 47.5 Z" fill="#e0a33a" stroke="#c98a25" strokeWidth="0.5" strokeLinejoin="round"/>
      <path d="M40 80.5 L39 86 M48 80.5 L48.5 86" stroke="#6b4a2e" strokeWidth="1.8" strokeLinecap="round"/>
      <path d="M36.5 86.3 L41.5 86 M46 86.3 L51.5 86" stroke="#6b4a2e" strokeWidth="1.6" strokeLinecap="round"/>
    </g>
    <g transform="translate(83 52) scale(0.95)">
      <path d="M0 0 C-7 -6 -8 -15 -3 -20 C2 -15 3 -7 1 0 Z" fill="#3f9a45"/>
      <path d="M1 0 C2 -8 8 -15 15 -14 C12 -8 7 -3 3 0.5 Z" fill="#2c7433"/>
      <path d="M-1 0.5 C-6 -4 -14 -4 -17 1 C-11 3 -5 3 -1 1.5 Z" fill="#6cc25f"/>
      <path d="M0 -1 C10 -1 14 6 12 13 C10.5 19 6 26 0.5 34 C-5 26 -9.5 19 -11 13 C-13 6 -9 -1 0 -1 Z" fill="#e8407a"/>
      <path d="M0.5 34 C0.3 37 -0.3 39 -1.3 41" stroke="#f3c6d6" strokeWidth="1.5" strokeLinecap="round" fill="none"/>
      <path d="M6 5 C8.5 8 8.5 13 7 17" stroke="#ffffff" strokeWidth="1.8" strokeLinecap="round" opacity="0.6" fill="none"/>
    </g>
  </g>
    </svg>
  );
}
