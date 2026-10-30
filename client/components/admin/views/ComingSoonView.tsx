type Props = {
  title: string;
};

export default function ComingSoonView({ title }: Props) {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center">
      <h1 className="text-2xl font-extrabold text-slate-900">{title}</h1>
      <p className="mt-2 max-w-md text-sm text-slate-500">
        This module is not built yet. It will show real data once it is connected to the tracking pipeline.
      </p>
    </div>
  );
}
