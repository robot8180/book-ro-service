type Props = { eyesClosed: boolean };

const eyeStyle = (closed: boolean) => ({
  transform: `scaleY(${closed ? 0.08 : 1})`,
  transformOrigin: "center",
  transformBox: "fill-box" as const,
  transition: "transform 250ms ease-in-out",
});

export default function AdminAvatar({ eyesClosed }: Props) {
  return (
    <div className="mx-auto h-24 w-24 overflow-hidden rounded-full bg-[#fcfcfc]">
      <svg viewBox="0 0 100 100" className="h-full w-full" aria-hidden="true">
        <circle cx="50" cy="50" r="48" fill="#FDE7C8" />
        <path d="M20 40 Q22 14 50 14 Q78 14 80 40 Q72 28 50 28 Q28 28 20 40 Z" fill="#3B2A1E" />
        <g style={eyeStyle(eyesClosed)}>
          <ellipse cx="38" cy="50" rx="7" ry="7" fill="#fff" stroke="#3B2A1E" strokeWidth="2" />
          <circle cx="39" cy="51" r="3.5" fill="#3B2A1E" />
        </g>
        <g style={eyeStyle(eyesClosed)}>
          <ellipse cx="62" cy="50" rx="7" ry="7" fill="#fff" stroke="#3B2A1E" strokeWidth="2" />
          <circle cx="63" cy="51" r="3.5" fill="#3B2A1E" />
        </g>
        <path d="M40 68 Q50 76 60 68" fill="none" stroke="#3B2A1E" strokeWidth="2.5" strokeLinecap="round" />
      </svg>
    </div>
  );
}
