import { Clock } from "lucide-react";

type Props = {
  title: string;
};

export default function ComingSoonView({ title }: Props) {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center rounded-xl border border-dashed border-slate-300 bg-white p-8 text-center">
      <span className="grid h-11 w-11 place-items-center rounded-xl bg-slate-100 text-slate-500">
        <Clock className="h-5 w-5" />
      </span>
      <h1 className="mt-4 text-xl font-semibold tracking-tight text-slate-900">{title}</h1>
      <p className="mt-2 max-w-md text-sm text-slate-500">
        This module is not built yet. It will show real data once it is connected to the tracking pipeline.
      </p>
    </div>
  );
}
