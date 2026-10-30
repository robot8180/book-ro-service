type StatCardProps = {
  label: string;
  value?: number;
};

export default function StatCard({ label, value }: StatCardProps) {
  return (
    <div className="rounded-2xl bg-white p-5 shadow-md">
      <div className="text-sm text-muted-foreground">{label}</div>
      <div className="mt-2 text-3xl font-extrabold text-primary">{value ?? "-"}</div>
    </div>
  );
}
