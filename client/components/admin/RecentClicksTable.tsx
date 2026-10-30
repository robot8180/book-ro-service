export type ClickEvent = {
  name: string;
  label: string | null;
  path: string | null;
  created_at: string;
};

type Props = {
  clicks: ClickEvent[];
};

export default function RecentClicksTable({ clicks }: Props) {
  return (
    <div className="rounded-2xl bg-white p-5 shadow-md">
      <h2 className="mb-4 text-xl font-bold">Recent clicks</h2>
      {clicks.length === 0 ? (
        <p className="text-sm text-muted-foreground">No clicks recorded yet.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="text-muted-foreground">
              <tr>
                <th className="py-2">When</th>
                <th className="py-2">Action</th>
                <th className="py-2">Label</th>
                <th className="py-2">Page</th>
              </tr>
            </thead>
            <tbody>
              {clicks.map((c, i) => (
                <tr key={`${c.created_at}-${i}`} className="border-t">
                  <td className="py-2">{new Date(c.created_at).toLocaleString()}</td>
                  <td className="py-2">{c.name}</td>
                  <td className="py-2">{c.label}</td>
                  <td className="py-2">{c.path}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
