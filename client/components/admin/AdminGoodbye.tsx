import AdminAvatar from "./AdminAvatar";

type Props = { name: string };

const LETTER_DELAY_MS = 60;

function animatedLetters(text: string, startMs: number) {
  return text.split("").map((char, i) => (
    <span
      key={i}
      aria-hidden="true"
      className="inline-block whitespace-pre"
      style={{ animation: `farewell-letter 400ms ease-out ${startMs + i * LETTER_DELAY_MS}ms both` }}
    >
      {char}
    </span>
  ));
}

export default function AdminGoodbye({ name }: Props) {
  const byeDelay = 300;
  const subtitleDelay = byeDelay + "Bye bye".length * LETTER_DELAY_MS;
  return (
    <section className="container flex min-h-[70vh] flex-col items-center justify-center py-12 text-center">
      <style>{`
        @keyframes farewell-letter {
          from { opacity: 0; transform: translateY(18px); }
          to { opacity: 1; transform: none; }
        }
      `}</style>
      <AdminAvatar eyesClosed={false} waving />
      <h1 className="mt-6 text-4xl font-extrabold" aria-label="Bye bye">
        {animatedLetters("Bye bye", byeDelay)}
      </h1>
      <p className="mt-2 text-xl font-semibold text-[#99A1B7]" aria-label={`Have a great day ${name}`}>
        {animatedLetters(`Have a great day ${name}`, subtitleDelay)}
      </p>
    </section>
  );
}
