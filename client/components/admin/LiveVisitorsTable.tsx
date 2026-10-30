export type LiveSession = {
  id: string;
  landing_page: string | null;
  last_seen: string;
  user_agent: string | null;
};

type Props = {
  sessions: LiveSession[];
};

export default function LiveVisitorsTable({ sessions }: Props) {
  return (
    <div className="rounded-2xl bg-white p-5 shadow-md">
      <h2 className="mb-4 text-xl font-bold">Live visitors (last 2 minutes)</h2>
      {sessions.length === 0 ? (
        <p className="text-sm text-muted-foreground">No visitors right now.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="text-muted-foreground">
              <tr>
                <th className="py-2">Landing page</th>
                <th className="py-2">Device</th>
                <th className="py-2">Last seen</th>
              </tr>
            </thead>
            <tbody>
              {sessions.map((s) => (
                <tr key={s.id} className="border-t">
                  <td className="py-2">{s.landing_page ?? "/"}</td>
                  <td className="py-2">{/Mobi|Android|iPhone/i.test(s.user_agent ?? "") ? "Mobile" : "Desktop"}</td>
                  <td className="py-2">{new Date(s.last_seen).toLocaleTimeString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
