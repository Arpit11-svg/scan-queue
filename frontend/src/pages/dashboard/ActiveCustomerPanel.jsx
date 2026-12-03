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
      className="max-w-7xl mx-auto bg-white/90 backdrop-blur-xl
        border border-white/80 shadow-sm rounded-2xl
        px-4 sm:px-6 py-4 mt-6"
    >
      {/* Header */}
      <div className="px-6 py-5 border-b border-slate-100">
        <h2 className="text-xl font-bold text-slate-800">
          Customer Management
        </h2>
        <p className="text-sm text-slate-500 mt-1">
          Manage your currently active customer.
        </p>
      </div>

      <div className="p-6">
        {/* Call Next Button */}
        <button
          onClick={handleCallNext}
          disabled={
            callingNext || !!activeCustomer || queueEntries.length === 0
          }
          className="w-full flex items-center justify-center gap-3
            bg-blue-600 hover:bg-blue-700 text-white
            py-4 px-5 rounded-xl font-semibold
            transition-all duration-200
            disabled:opacity-50 disabled:cursor-not-allowed"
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
        <div className="mt-6">
          {activeCustomer ? (
            <div className="border border-blue-200 rounded-xl overflow-hidden">
              {/* Active Header */}
              <div className="bg-blue-50 px-5 py-4 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <UserCheck size={19} className="text-blue-600" />
                  <h3 className="font-semibold text-slate-800">
                    Active Customer
                  </h3>
                </div>

                <span
                  className={`text-xs font-semibold px-3 py-1 rounded-full ${
                    activeCustomer.status === "ON_THE_WAY"
                      ? "bg-green-100 text-green-700"
                      : "bg-blue-100 text-blue-700"
                  }`}
                >
                  {activeCustomer.status === "ON_THE_WAY"
                    ? "On the Way"
                    : "Called"}
                </span>
              </div>

              {/* Customer Details */}
              <div className="p-5">
                {/* Customer Response */}
                {activeCustomer.status === "ON_THE_WAY" ? (
                  <div
                    className="mb-5 flex items-center gap-3 p-4
                    bg-green-50 border border-green-200 rounded-xl"
                  >
                    <div
                      className="w-10 h-10 rounded-full bg-green-100
                        flex items-center justify-center shrink-0"
                    >
                      <CheckCircle2 size={21} className="text-green-600" />
                    </div>

                    <div>
                      <p className="font-semibold text-green-800 text-sm">
                        Customer is on the way!
                      </p>

                      <p className="text-xs text-green-700 mt-1">
                        The customer has confirmed that they are heading
                        towards your Counter.
                      </p>
                    </div>
                  </div>
                ) : (
                  <div
                    className="mb-5 flex items-center gap-3 p-4
                    bg-blue-50 border border-blue-200 rounded-xl"
                  >
                    <div
                      className="w-10 h-10 rounded-full bg-blue-100
                        flex items-center justify-center shrink-0"
                    >
                      <Clock size={21} className="text-blue-600" />
                    </div>

                    <div>
                      <p className="font-semibold text-blue-800 text-sm">
                        Waiting for customer response
                      </p>

                      <p className="text-xs text-blue-700 mt-1">
                        The customer has been called and hasn't confirmed yet.
                      </p>
                    </div>
                  </div>
                )}
                {/* Name and Token */}
                <div className="flex items-center justify-between gap-4 mb-6">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center">
                      <UserRound size={23} className="text-blue-600" />
                    </div>

                    <div>
                      <p className="text-xs text-slate-500">Customer Name</p>
                      <h4 className="text-lg font-bold text-slate-800">
                        {activeCustomer.name}
                      </h4>
                    </div>
                  </div>

                  <div className="text-right">
                    <p className="text-xs text-slate-500">Token Number</p>
                    <p className="text-2xl font-bold text-blue-600">
                      #{activeCustomer.token_number}
                    </p>
                  </div>
                </div>

                {/* Additional Details */}
                <div className="grid grid-cols-2 gap-3">
                  <div className="bg-slate-50 rounded-lg p-3">
                    <div className="flex items-center gap-2 text-slate-500 mb-1">
                      <Users size={15} />
                      <span className="text-xs">Party Size</span>
                    </div>
                    <p className="font-semibold text-slate-800">
                      {activeCustomer.party_size}
                    </p>
                  </div>

                  <div className="bg-slate-50 rounded-lg p-3">
                    <div className="flex items-center gap-2 text-slate-500 mb-1">
                      <Hash size={15} />
                      <span className="text-xs">Customer ID</span>
                    </div>
                    <p className="font-semibold text-slate-800">
                      {activeCustomer.id}
                    </p>
                  </div>
                </div>

                {/* Customer Actions */}
                <div className="mt-5 grid grid-cols-2 gap-3">
                  {/* Mark as Served */}
                  <button
                    onClick={handleMarkServed}
                    disabled={serving || leaving}
                    className="h-11 flex items-center justify-center gap-2
                      bg-green-600 text-white
                      hover:bg-green-700 rounded-lg font-semibold text-sm
                      transition-colors
                      disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <CheckCircle2 size={17} />

                    {serving ? "Serving..." : "Mark as Served"}
                  </button>

                  {/* Cancel Customer */}
                  <button
                    onClick={cancelActiveCustomer}
                    disabled={leaving || serving}
                    className="h-11 flex items-center justify-center gap-2
                        border border-red-200 text-red-600
                        hover:bg-red-50 rounded-lg font-semibold text-sm
                        transition-colors
                        disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <LogOut size={17} />

                    {leaving ? "Cancelling..." : "Cancel Customer"}
                  </button>
                </div>
              </div>
            </div>
          ) : (
            /* Empty State */
            <div className="border border-dashed border-slate-300 rounded-xl p-8 text-center">
              <div className="w-14 h-14 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <UserRound size={26} className="text-slate-400" />
              </div>

              <h3 className="font-semibold text-slate-700">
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
