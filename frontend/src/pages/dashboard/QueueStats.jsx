function QueueStats({ queueStats, currentTime }) {
  return (
    <section
      className="max-w-7xl mx-auto bg-white/90 backdrop-blur-xl
              border border-white/80 shadow-sm rounded-2xl
              px-4 sm:px-6 py-4 mt-6"
    >
      <h2 className="text-lg font-bold text-slate-800 mb-4">
        Today's Queue Stats
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        <div className="p-4 bg-slate-50 rounded-xl text-center">
          <p className="text-sm text-slate-500">Waiting</p>
          <p className="text-2xl font-bold text-slate-800">
            {queueStats.waiting}
          </p>
        </div>
        <div className="p-4 bg-slate-50 rounded-xl text-center">
          <p className="text-sm text-slate-500">Called</p>
          <p className="text-2xl font-bold text-slate-800">
            {queueStats.called}
          </p>
        </div>
        <div className="p-4 bg-slate-50 rounded-xl text-center">
          <p className="text-sm text-slate-500">Served</p>
          <p className="text-2xl font-bold text-slate-800">
            {queueStats.served}
          </p>
        </div>

        <div className="p-4 bg-slate-50 rounded-xl text-center">
          <p className="text-sm text-slate-500">Current Time</p>
          <p className="text-2xl font-bold text-slate-800">
            {currentTime.toLocaleTimeString()}
          </p>
        </div>
      </div>
    </section>
  );
}

export default QueueStats;
