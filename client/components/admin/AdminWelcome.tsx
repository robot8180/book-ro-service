import AdminAvatar from "./AdminAvatar";

type Props = { name: string };

const LETTER_DELAY_MS = 60;

function animatedLetters(text: string, startMs: number) {
  return text.split("").map((char, i) => (
    <span
      key={i}
      aria-hidden="true"
      className="inline-block whitespace-pre"
      style={{ animation: `welcome-letter 400ms ease-out ${startMs + i * LETTER_DELAY_MS}ms both` }}
    >
      {char}
    </span>
  ));
}

export default function AdminWelcome({ name }: Props) {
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
        <AdminAvatar eyesClosed={false} namaste />
      </div>
      <h1 className="mt-6 text-4xl font-extrabold" aria-label={`Welcome back ${name}`}>
        {animatedLetters("Welcome back", 300)}
      </h1>
      <p className="mt-2 text-xl font-semibold text-[#99A1B7]" aria-label={name}>
        {animatedLetters(name, 300 + "Welcome back".length * LETTER_DELAY_MS)}
      </p>
    </section>
  );
}
