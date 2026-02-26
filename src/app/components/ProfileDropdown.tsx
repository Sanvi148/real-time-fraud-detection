import { motion, AnimatePresence } from "motion/react";
import { Shield, User, Settings, LogOut, ChevronDown, Users } from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router";

interface ProfileDropdownProps {
  userName: string;
  userEmail: string;
  accountType: string;
  onSwitchAccount: () => void;
}

export function ProfileDropdown({ userName, userEmail, accountType, onSwitchAccount }: ProfileDropdownProps) {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("userAccount");
    localStorage.removeItem("userEmail");
    localStorage.removeItem("userName");
    navigate("/");
  };

  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase();
  };

  const getAccountColor = (type: string) => {
    switch (type) {
      case "admin":
        return "from-purple-500 to-pink-500";
      case "analyst":
        return "from-blue-500 to-cyan-500";
      case "guest":
        return "from-slate-500 to-slate-600";
      default:
        return "from-purple-500 to-pink-500";
    }
  };

  return (
    <div className="relative">
      {/* Profile Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-3 pl-3 border-l border-white/10 hover:bg-white/5 rounded-lg transition-all"
      >
        <div className="text-right hidden lg:block">
          <p className="text-sm font-medium text-white">{userName}</p>
          <p className="text-xs text-slate-400 capitalize">{accountType}</p>
        </div>
        <div className={`w-10 h-10 rounded-full bg-gradient-to-br ${getAccountColor(accountType)} flex items-center justify-center`}>
          <span className="text-white font-semibold text-sm">{getInitials(userName)}</span>
        </div>
        <ChevronDown className={`w-4 h-4 text-slate-400 transition-transform ${isOpen ? "rotate-180" : ""}`} />
      </button>

      {/* Dropdown Menu */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <div
              className="fixed inset-0 z-40"
              onClick={() => setIsOpen(false)}
            />

            {/* Dropdown */}
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="absolute right-0 top-full mt-2 w-72 rounded-xl bg-slate-900 border border-white/10 shadow-2xl backdrop-blur-xl z-50 overflow-hidden"
            >
              {/* User Info */}
              <div className="p-4 border-b border-white/10 bg-gradient-to-r from-blue-600/10 to-purple-600/10">
                <div className="flex items-center gap-3 mb-3">
                  <div className={`w-12 h-12 rounded-full bg-gradient-to-br ${getAccountColor(accountType)} flex items-center justify-center`}>
                    <span className="text-white font-semibold">{getInitials(userName)}</span>
                  </div>
                  <div className="flex-1">
                    <p className="font-semibold text-white">{userName}</p>
                    <p className="text-sm text-slate-400">{userEmail}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2 px-2 py-1 rounded-lg bg-blue-500/10 border border-blue-500/30">
                  <Shield className="w-4 h-4 text-blue-400" />
                  <span className="text-xs font-medium text-blue-400 capitalize">{accountType} Account</span>
                </div>
              </div>

              {/* Menu Items */}
              <div className="p-2">
                <button
                  onClick={() => {
                    setIsOpen(false);
                    onSwitchAccount();
                  }}
                  className="w-full flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-white/5 text-slate-300 hover:text-white transition-all"
                >
                  <Users className="w-5 h-5" />
                  <span className="font-medium">Switch Account</span>
                </button>

                <button
                  onClick={() => setIsOpen(false)}
                  className="w-full flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-white/5 text-slate-300 hover:text-white transition-all"
                >
                  <User className="w-5 h-5" />
                  <span className="font-medium">Profile Settings</span>
                </button>

                <button
                  onClick={() => setIsOpen(false)}
                  className="w-full flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-white/5 text-slate-300 hover:text-white transition-all"
                >
                  <Settings className="w-5 h-5" />
                  <span className="font-medium">Settings</span>
                </button>
              </div>

              {/* Logout */}
              <div className="p-2 border-t border-white/10">
                <button
                  onClick={handleLogout}
                  className="w-full flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-red-500/10 text-slate-300 hover:text-red-400 transition-all"
                >
                  <LogOut className="w-5 h-5" />
                  <span className="font-medium">Logout</span>
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
