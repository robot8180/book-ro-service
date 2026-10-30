import AdminAvatar from "./AdminAvatar";

const LETTER_DELAY_MS = 60;

export default function AdminWelcome() {
  return (
    <section className="container flex min-h-[70vh] flex-col items-center justify-center py-12 text-center">
      <style>{`
        @keyframes welcome-letter {
          from { opacity: 0; transform: translateY(18px); }
          to { opacity: 1; transform: none; }
        }
        @keyframes welcome-avatar {
          from { opacity: 0; transform: scale(0.6); }
          to { opacity: 1; transform: scale(1); }
        }
      `}</style>
      <div style={{ animation: "welcome-avatar 500ms ease-out both" }}>
        <AdminAvatar eyesClosed={false} />
      </div>
      <h1 className="mt-6 text-4xl font-extrabold" aria-label="Welcome Kareem">
        {"Welcome Kareem".split("").map((char, i) => (
          <span
            key={i}
            aria-hidden="true"
            className="inline-block whitespace-pre"
            style={{
              animation: `welcome-letter 400ms ease-out ${i * LETTER_DELAY_MS + 300}ms both`,
            }}
          >
            {char}
          </span>
        ))}
      </h1>
    </section>
  );
}
