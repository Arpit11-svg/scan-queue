import {
  CheckCircle2,
  Clock,
  Hash,
  LogOut,
  PhoneCall,
  UserCheck,
  UserRound,
  Users,
} from "lucide-react";

function ActiveCustomerPanel({
  activeCustomer,
  callingNext,
  handleCallNext,
  handleMarkServed,
  cancelActiveCustomer,
  queueEntries,
  serving,
  leaving,
}) {
  return (
    <section
      className="max-w-7xl mx-4 sm:mx-8 lg:mx-auto mt-6 rounded-3xl
        border border-slate-200/80 bg-white p-5 shadow-sm sm:p-6"
    >
      {/* Header */}
      <div className="mb-5">
        <h2 className="text-lg font-bold tracking-tight text-slate-900">
          Customer management
        </h2>
        <p className="mt-1 text-sm text-slate-500">
          Manage your currently active customer.
        </p>
      </div>

      <div>
        {/* Call Next Button */}
        <button
          onClick={handleCallNext}
          disabled={
            callingNext || !!activeCustomer || queueEntries.length === 0
          }
          className="flex w-full items-center justify-center gap-3 rounded-2xl
            bg-gradient-to-r from-blue-700 to-indigo-700 px-5 py-4 font-semibold text-white
            shadow-md shadow-blue-900/10 transition hover:from-blue-800 hover:to-indigo-800
            focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700
            disabled:cursor-not-allowed disabled:opacity-50"
        >
          <PhoneCall size={19} />

          {callingNext
            ? "Calling Customer..."
            : queueEntries.length === 0
              ? "No Customers in Queue"
              : activeCustomer
                ? "Customer Already Active"
                : "Call Next Customer"}
        </button>

        {/* Active Customer */}
        <div className="mt-5">
          {activeCustomer ? (
            <div className="overflow-hidden rounded-2xl border border-blue-100 bg-white">
              {/* Active Header */}
              <div className="flex items-center justify-between gap-3 border-b border-blue-100 bg-blue-50/70 px-4 py-4 sm:px-5">
                <div className="flex items-center gap-2">
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white text-blue-600 shadow-sm">
                    <UserCheck size={18} />
                  </span>
                  <h3 className="font-semibold text-slate-900">
                    Active Customer
                  </h3>
                </div>

                <span
                  className={`shrink-0 rounded-full px-3 py-1 text-xs font-semibold ${
                    activeCustomer.status === "ON_THE_WAY"
                      ? "border border-emerald-200 bg-emerald-50 text-emerald-700"
                      : "border border-blue-200 bg-blue-50 text-blue-700"
                  }`}
                >
                  {activeCustomer.status === "ON_THE_WAY"
                    ? "On the Way"
                    : "Called"}
                </span>
              </div>

              {/* Customer Details */}
              <div className="p-4 sm:p-5">
                {/* Customer Response */}
                {activeCustomer.status === "ON_THE_WAY" ? (
                  <div
                    className="mb-5 flex items-center gap-3 rounded-2xl
                    border border-emerald-200 bg-emerald-50/80 p-4"
                  >
                    <div
                      className="flex h-10 w-10 shrink-0 items-center justify-center
                        rounded-xl bg-white text-emerald-600 shadow-sm"
                    >
                      <CheckCircle2 size={21} />
                    </div>

                    <div>
                      <p className="text-sm font-semibold text-emerald-900">
                        Customer is on the way!
                      </p>

                      <p className="mt-1 text-xs text-emerald-800">
                        The customer has confirmed that they are heading
                        towards your Counter.
                      </p>
                    </div>
                  </div>
                ) : (
                  <div
                    className="mb-5 flex items-center gap-3 rounded-2xl
                    border border-blue-100 bg-blue-50/80 p-4"
                  >
                    <div
                      className="flex h-10 w-10 shrink-0 items-center justify-center
                        rounded-xl bg-white text-blue-600 shadow-sm"
                    >
                      <Clock size={21} />
                    </div>

                    <div>
                      <p className="text-sm font-semibold text-blue-900">
                        Waiting for customer response
                      </p>

                      <p className="mt-1 text-xs text-blue-800">
                        The customer has been called and hasn't confirmed yet.
                      </p>
                    </div>
                  </div>
                )}
                {/* Name and Token */}
                <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                  <div className="flex items-center gap-3">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
                      <UserRound size={23} />
                    </div>

                    <div>
                      <p className="text-xs text-slate-500">Customer Name</p>
                      <h4 className="text-lg font-bold text-slate-900">
                        {activeCustomer.name}
                      </h4>
                    </div>
                  </div>

                  <div className="text-left sm:text-right">
                    <p className="text-xs text-slate-500">Token Number</p>
                    <p className="text-2xl font-bold tracking-tight text-blue-700">
                      #{activeCustomer.token_number}
                    </p>
                  </div>
                </div>

                {/* Additional Details */}
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div className="rounded-2xl border border-slate-100 bg-slate-50/80 p-4">
                    <div className="flex items-center gap-2 text-slate-500 mb-1">
                      <Users size={15} className="text-slate-400" />
                      <span className="text-xs">Party Size</span>
                    </div>
                    <p className="font-semibold text-slate-900">
                      {activeCustomer.party_size}
                    </p>
                  </div>

                  <div className="rounded-2xl border border-slate-100 bg-slate-50/80 p-4">
                    <div className="flex items-center gap-2 text-slate-500 mb-1">
                      <Hash size={15} className="text-slate-400" />
                      <span className="text-xs">Customer ID</span>
                    </div>
                    <p className="font-semibold text-slate-900">
                      {activeCustomer.id}
                    </p>
                  </div>
                </div>

                {/* Customer Actions */}
                <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {/* Mark as Served */}
                  <button
                    onClick={handleMarkServed}
                    disabled={serving || leaving}
                    className="flex h-11 items-center justify-center gap-2 rounded-xl
                      bg-emerald-600 text-sm font-semibold text-white transition-colors
                      hover:bg-emerald-700 focus-visible:outline-2 focus-visible:outline-offset-2
                      focus-visible:outline-emerald-600 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    <CheckCircle2 size={17} />

                    {serving ? "Serving..." : "Mark as Served"}
                  </button>

                  {/* Cancel Customer */}
                  <button
                    onClick={cancelActiveCustomer}
                    disabled={leaving || serving}
                    className="flex h-11 items-center justify-center gap-2 rounded-xl
                        border border-rose-200 text-sm font-semibold text-rose-700 transition-colors
                        hover:bg-rose-50 focus-visible:outline-2 focus-visible:outline-offset-2
                        focus-visible:outline-rose-600 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    <LogOut size={17} />

                    {leaving ? "Cancelling..." : "Cancel Customer"}
                  </button>
                </div>
              </div>
            </div>
          ) : (
            /* Empty State */
            <div className="rounded-2xl border border-dashed border-slate-200 bg-slate-50/70 p-8 text-center">
              <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-slate-400 shadow-sm">
                <UserRound size={26} />
              </div>

              <h3 className="font-semibold text-slate-800">
                No Active Customer
              </h3>

              <p className="text-sm text-slate-500 mt-1">
                Call the next customer when you're ready to serve.
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

export default ActiveCustomerPanel;
