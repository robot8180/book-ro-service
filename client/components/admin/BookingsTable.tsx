export type Booking = {
  id: number;
  name: string;
  phone: string;
  location: string;
  service_type: string;
  created_at: string;
};

type Props = {
  bookings: Booking[];
};

export default function BookingsTable({ bookings }: Props) {
  return (
    <div className="rounded-2xl bg-white p-5 shadow-md">
      <h2 className="mb-4 text-xl font-bold">Recent bookings</h2>
      {bookings.length === 0 ? (
        <p className="text-sm text-muted-foreground">No bookings yet.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="text-muted-foreground">
              <tr>
                <th className="py-2">When</th>
                <th className="py-2">Name</th>
                <th className="py-2">Phone</th>
                <th className="py-2">Location</th>
                <th className="py-2">Service</th>
              </tr>
            </thead>
            <tbody>
              {bookings.map((b) => (
                <tr key={b.id} className="border-t">
                  <td className="py-2">{new Date(b.created_at).toLocaleString()}</td>
                  <td className="py-2">{b.name}</td>
                  <td className="py-2">
                    <a href={`tel:${b.phone}`} className="text-primary">
                      {b.phone}
                    </a>
                  </td>
                  <td className="py-2">{b.location}</td>
                  <td className="py-2">{b.service_type}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
