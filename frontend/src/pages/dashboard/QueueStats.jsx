import { CheckCircle2, Clock3, PhoneCall, Users } from "lucide-react";

function QueueStats({ queueStats, currentTime }) {
  return (
    <section
      className="max-w-7xl mx-4 sm:mx-8 lg:mx-auto mt-6 rounded-3xl
              border border-slate-200/80 bg-white p-5 shadow-sm sm:p-6"
    >
      <div className="mb-5">
        <h2 className="text-lg font-bold tracking-tight text-slate-900">
          Queue overview
        </h2>
        <p className="mt-1 text-sm text-slate-500">
          Today's activity at a glance
        </p>
      </div>
      <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        <div className="rounded-2xl border border-blue-100 bg-blue-50/70 p-4 sm:p-5">
          <div className="flex items-center justify-between">
            <p className="text-sm font-medium text-slate-600">Waiting</p>
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white text-blue-600 shadow-sm">
              <Users size={18} />
            </span>
          </div>
          <p className="mt-4 text-3xl font-bold tracking-tight text-slate-900">
            {queueStats.waiting}
          </p>
          <p className="mt-1 text-xs text-slate-500">In the queue</p>
        </div>

        <div className="rounded-2xl border border-amber-100 bg-amber-50/70 p-4 sm:p-5">
          <div className="flex items-center justify-between">
            <p className="text-sm font-medium text-slate-600">Called</p>
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white text-amber-600 shadow-sm">
              <PhoneCall size={18} />
            </span>
          </div>
          <p className="mt-4 text-3xl font-bold tracking-tight text-slate-900">
            {queueStats.called}
          </p>
          <p className="mt-1 text-xs text-slate-500">Awaiting response</p>
        </div>

        <div className="rounded-2xl border border-emerald-100 bg-emerald-50/70 p-4 sm:p-5">
          <div className="flex items-center justify-between">
            <p className="text-sm font-medium text-slate-600">Served</p>
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white text-emerald-600 shadow-sm">
              <CheckCircle2 size={18} />
            </span>
          </div>
          <p className="mt-4 text-3xl font-bold tracking-tight text-slate-900">
            {queueStats.served}
          </p>
          <p className="mt-1 text-xs text-slate-500">Completed today</p>
        </div>

        <div className="rounded-2xl border border-violet-100 bg-violet-50/70 p-4 sm:p-5">
          <div className="flex items-center justify-between">
            <p className="text-sm font-medium text-slate-600">Current time</p>
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white text-violet-600 shadow-sm">
              <Clock3 size={18} />
            </span>
          </div>
          <p className="mt-4 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            {currentTime.toLocaleTimeString()}
          </p>
          <p className="mt-1 text-xs text-slate-500">Local time</p>
        </div>
      </div>
    </section>
  );
}

export default QueueStats;
