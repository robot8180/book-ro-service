type Props = { eyesClosed: boolean; waving?: boolean; namaste?: boolean };

const eyeStyle = (closed: boolean) => ({
  transform: `scaleY(${closed ? 0.08 : 1})`,
  transformOrigin: "center",
  transformBox: "fill-box" as const,
  transition: "transform 250ms ease-in-out",
});

const waveStyle = {
  transformOrigin: "96px 70px",
  transformBox: "view-box" as const,
  animation: "avatar-wave 600ms ease-in-out 0s 4 alternate",
};

const handStyle = (fromX: number) => ({
  animation: `avatar-hand-${fromX < 0 ? "left" : "right"} 700ms ease-out 200ms both`,
});

export default function AdminAvatar({ eyesClosed, waving = false, namaste = false }: Props) {
  return (
    <div className="mx-auto h-24 w-36">
      <style>{`
        @keyframes avatar-wave {
          from { transform: rotate(-12deg); }
          to { transform: rotate(18deg); }
        }
        @keyframes avatar-hand-left {
          from { opacity: 0; transform: translate(-26px, 14px); }
          to { opacity: 1; transform: none; }
        }
        @keyframes avatar-hand-right {
          from { opacity: 0; transform: translate(26px, 14px); }
          to { opacity: 1; transform: none; }
        }
      `}</style>
      <svg viewBox="-20 0 160 100" className="h-full w-full" aria-hidden="true">
        {waving && (
          <g style={waveStyle}>
            <path d="M96 70 Q112 60 116 36" fill="none" stroke="#FDE7C8" strokeWidth="11" strokeLinecap="round" />
            <circle cx="118" cy="30" r="7" fill="#FDE7C8" />
          </g>
        )}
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
        {namaste && (
          <g>
            <circle cx="43" cy="86" r="7" fill="#F5CFA0" stroke="#3B2A1E" strokeWidth="1.5" style={handStyle(-1)} />
            <circle cx="57" cy="86" r="7" fill="#F5CFA0" stroke="#3B2A1E" strokeWidth="1.5" style={handStyle(1)} />
          </g>
        )}
      </svg>
    </div>
  );
}
