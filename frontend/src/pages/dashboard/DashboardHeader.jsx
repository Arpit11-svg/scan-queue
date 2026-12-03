import {
  Settings,
  LogOut,
  UserRound,
  Headset,
} from "lucide-react";
import Logo from "../../components/ui/Logo.jsx";
import IconButton from "../../components/ui/IconButton.jsx";

function DashboardHeader({ business, logout, navigate }) {
  return (
    <>
      {/* Dashboard Navbar */}
      <header className="px-4 py-4 md:px-8">
        <nav
          className="max-w-7xl mx-auto bg-white/90 backdrop-blur-xl
          border border-white/80 shadow-sm rounded-2xl
          px-4 sm:px-6 py-4"
        >
          <div className="flex items-center justify-between gap-4">
            {/* Logo and Brand */}
            <div className="flex items-center gap-2 shrink-0">
              <Logo />
              <span className="text-xl font-bold tracking-tight text-slate-800">
                ScanQ
              </span>
            </div>

            {/* Right Navbar Items */}
            <div className="flex items-center gap-3 sm:gap-5">
              {/* SMS Status */}
              <div
                className="hidden md:flex items-center gap-2
                bg-slate-50 border border-slate-100
                rounded-full px-3 py-1.5"
              >
                <span className="w-2 h-2 rounded-full bg-emerald-500" />
                <span className="text-xs font-medium text-slate-600">SMS</span>
              </div>

              {/* WhatsApp Status */}
              <div
                className="hidden md:flex items-center gap-2
                bg-slate-50 border border-slate-100
                rounded-full px-3 py-1.5"
              >
                <span className="w-2 h-2 rounded-full bg-emerald-500" />
                <span className="text-xs font-medium text-slate-600">
                  WhatsApp
                </span>
              </div>

              {/* Business Email */}
              <div className="hidden sm:flex items-center gap-2 text-slate-600">
                <IconButton icon={UserRound} title="Business Profile" />
                <span className="text-sm max-w-[180px] truncate">
                  {business?.email}
                </span>
              </div>

              {/* Settings Icon */}
              <IconButton icon={Settings} title="Settings" />

              {/* support Icon */}
              <IconButton icon={Headset} title="Support" />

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
        className="max-w-7xl mx-auto bg-white/90 backdrop-blur-xl
              border border-white/80 shadow-sm rounded-2xl
              px-4 sm:px-6 py-4 flex items-center justify-between"
      >
        <span className="text-xl font-bold text-slate-800">
          {business?.name}
        </span>

        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate("/qrcode")}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
          >
            QR Code
          </button>

          <button
            onClick={() => navigate(`/join/${business.id}/${business.name}`)}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
          >
            Add Walk-In
          </button>
        </div>
      </main>
    </>
  );
}

export default DashboardHeader;
