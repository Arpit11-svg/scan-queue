import { User, Users } from "lucide-react";

function QueueEntries({ queueEntries }) {
  return (
    <section
      className="max-w-7xl mx-4 sm:mx-8 lg:mx-auto mt-6 rounded-3xl
        border border-slate-200/80 bg-white p-5 shadow-sm sm:p-6"
    >
      <div className="mb-5 flex items-center justify-between gap-4">
        <div>
          <h2 className="text-lg font-bold tracking-tight text-slate-900">
            Queue entries
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Customers currently waiting for service
          </p>
        </div>
        <span className="shrink-0 rounded-full bg-slate-100 px-3 py-1 text-sm font-semibold text-slate-700">
          {queueEntries.length}
        </span>
      </div>

      {queueEntries.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-200 bg-slate-50/70 py-10 text-center">
          <span className="mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-slate-400 shadow-sm">
            <Users className="h-6 w-6" />
          </span>

          <p className="font-semibold text-slate-800">
            No customers in the queue
          </p>

          <p className="text-sm text-slate-400 mt-1">
            Customers who join your queue will appear here.
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {queueEntries.map((entry) => (
            <div
              key={entry.id}
              className="group flex items-center justify-between gap-4 rounded-2xl border border-slate-100 bg-white p-3.5 transition hover:border-blue-200 hover:bg-blue-50/30 sm:p-4"
            >
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-blue-50 text-blue-600 transition group-hover:bg-blue-100">
                  <User className="h-5 w-5" />
                </div>

                <div className="min-w-0">
                  <p className="truncate font-semibold text-slate-800">
                    {entry.name}
                  </p>
                  <p className="mt-0.5 text-sm text-slate-500">
                    Token: #{entry.token_number}
                  </p>
                </div>
              </div>

              <span className="shrink-0 rounded-full border border-blue-100 bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
                {entry.status}
              </span>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}

export default QueueEntries;
