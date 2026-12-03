import {
  Settings,
  LogOut,
  UserRound,
  Headset,
  QrCode,
  UserPlus,
} from "lucide-react";
import Logo from "../../components/ui/Logo.jsx";
import IconButton from "../../components/ui/IconButton.jsx";

function DashboardHeader({ business, logout, navigate }) {
  return (
    <>
      {/* Dashboard Navbar */}
      <header className="px-4 pt-5 md:px-8">
        <nav
          className="max-w-7xl mx-auto bg-white/90 backdrop-blur-xl
          border border-slate-200/80 shadow-sm rounded-2xl
          px-4 sm:px-6 py-3.5"
        >
          <div className="flex items-center justify-between gap-4">
            {/* Logo and Brand */}
            <div className="flex items-center gap-2 shrink-0">
              <Logo />
              <span className="text-lg font-bold tracking-tight text-slate-900">
                ScanQ
              </span>
            </div>

            {/* Right Navbar Items */}
            <div className="flex items-center gap-2 sm:gap-3">
              {/* SMS Status */}
              <div
                className="hidden lg:flex items-center gap-2
                bg-emerald-50 border border-emerald-100
                rounded-full px-3 py-1.5"
              >
                <span className="w-2 h-2 rounded-full bg-emerald-500 ring-2 ring-emerald-100" />
                <span className="text-xs font-medium text-emerald-800">SMS</span>
              </div>

              {/* WhatsApp Status */}
              <div
                className="hidden lg:flex items-center gap-2
                bg-emerald-50 border border-emerald-100
                rounded-full px-3 py-1.5"
              >
                <span className="w-2 h-2 rounded-full bg-emerald-500 ring-2 ring-emerald-100" />
                <span className="text-xs font-medium text-emerald-800">
                  WhatsApp
                </span>
              </div>

              {/* Business Email */}
              <div className="hidden sm:flex items-center gap-2.5 text-slate-600">
                <IconButton
                  icon={UserRound}
                  title="Business Profile"
                  className="bg-slate-100"
                />
                <span className="text-sm max-w-[180px] truncate font-medium">
                  {business?.email}
                </span>
              </div>

              {/* Settings Icon */}
              <IconButton
                icon={Settings}
                title="Settings"
                className="hover:bg-slate-100"
              />

              {/* support Icon */}
              <IconButton
                icon={Headset}
                title="Support"
                className="hover:bg-slate-100"
              />

              {/* Logout */}
              <IconButton
                icon={LogOut}
                title="Logout"
                onClick={logout}
                className="hover:text-red-600 hover:bg-red-50"
              />
            </div>
          </div>
        </nav>
      </header>

      {/* QRCode Generator */}
      <main
        className="max-w-7xl mx-4 sm:mx-8 lg:mx-auto mt-5
              rounded-3xl bg-gradient-to-br from-blue-700 via-blue-700 to-indigo-800
              px-5 py-6 sm:px-8 sm:py-7 text-white shadow-lg shadow-blue-900/10
              flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between"
      >
        <div>
          <p className="text-sm font-medium text-blue-100">Business workspace</p>
          <h1 className="mt-1 text-2xl font-bold tracking-tight sm:text-3xl">
            {business?.name}
          </h1>
        </div>

        <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
          <button
            onClick={() => navigate("/qrcode")}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-4 py-2.5 text-sm font-semibold text-blue-700 shadow-sm transition hover:bg-blue-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <QrCode size={17} />
            QR Code
          </button>

          <button
            onClick={() => navigate(`/join/${business.id}/${business.name}`)}
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/25 bg-white/10 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <UserPlus size={17} />
            Add Walk-In
          </button>
        </div>
      </main>
    </>
  );
}

export default DashboardHeader;
