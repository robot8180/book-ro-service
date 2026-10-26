export default function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden
    >
      <path d="M3 21l1.65-4.8A9 9 0 1 1 8.2 19.8L3 21z" />
      <path d="M9 10a.5.5 0 0 0 1 0V9.5a.5.5 0 0 0-.5-.5h-.3a.5.5 0 0 0-.4.2L8.3 9.4a.5.5 0 0 0-.1.4 5 5 0 0 0 3 3 .5.5 0 0 0 .4-.1l.3-.4a.5.5 0 0 0 .2-.4v-.3a.5.5 0 0 0-.5-.5H11a.5.5 0 0 0-.5.5 1 1 0 0 1-1-1" />
    </svg>
  );
}
