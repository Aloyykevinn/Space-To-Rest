import { Outlet, useLocation, useNavigate } from "react-router";
import { ArrowLeft } from "lucide-react";

export function Layout() {
  const location = useLocation();
  const navigate = useNavigate();
  const isHome = location.pathname === "/";

  return (
    <div className="flex flex-col h-[100dvh] w-full max-w-[430px] mx-auto bg-slate-50 relative overflow-hidden font-sans">
      {/* App Header (Only show back button if not on home) */}
      {!isHome && (
        <div className="flex items-center p-4 bg-white/80 backdrop-blur-md sticky top-0 z-20 border-b border-slate-100 shadow-sm w-full">
          <div className="w-full flex items-center">
            <button 
              onClick={() => navigate(-1)}
              className="p-2 rounded-full hover:bg-slate-100 transition-colors flex items-center justify-center"
            >
              <ArrowLeft className="w-6 h-6 text-slate-700" />
            </button>
            <h1 className="ml-2 font-semibold text-lg text-slate-800 tracking-tight">Space To Rest</h1>
          </div>
        </div>
      )}
      
      {/* Main Content Area */}
      <div className="flex-1 overflow-y-auto overflow-x-hidden relative bg-white flex flex-col">
        <div className="flex-1 w-full mx-auto bg-white min-h-full">
          <Outlet />
        </div>
      </div>
    </div>
  );
}
