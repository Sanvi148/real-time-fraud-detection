import { motion, AnimatePresence } from "motion/react";
import { Shield, Activity, User as UserIcon, CheckCircle2, X } from "lucide-react";
import { useNavigate } from "react-router";

interface AccountSwitcherProps {
  isOpen: boolean;
  onClose: () => void;
  currentAccount: string;
}

const accounts = [
  {
    id: "admin",
    name: "Admin User",
    email: "admin@fraudguard.ai",
    role: "System Administrator",
    icon: Shield,
    color: "from-purple-500 to-pink-500",
    description: "Full system access and control",
  },
  {
    id: "analyst",
    name: "Analyst User",
    email: "analyst@fraudguard.ai",
    role: "Fraud Analyst",
    icon: Activity,
    color: "from-blue-500 to-cyan-500",
    description: "Transaction monitoring and analysis",
  },
  {
    id: "guest",
    name: "Guest User",
    email: "guest@fraudguard.ai",
    role: "Guest Account",
    icon: UserIcon,
    color: "from-slate-500 to-slate-600",
    description: "Read-only access",
  },
];

export function AccountSwitcher({ isOpen, onClose, currentAccount }: AccountSwitcherProps) {
  const navigate = useNavigate();

  const handleSwitchAccount = (accountId: string) => {
    const account = accounts.find((acc) => acc.id === accountId);
    if (account) {
      localStorage.setItem("userAccount", accountId);
      localStorage.setItem("userEmail", account.email);
      localStorage.setItem("userName", account.name);
      onClose();
      // Refresh the page to update the UI
      window.location.reload();
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
          />

          {/* Modal */}
          <div className="fixed inset-0 flex items-center justify-center z-50 p-6">
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ duration: 0.3 }}
              className="w-full max-w-2xl rounded-2xl bg-slate-900 border border-white/10 shadow-2xl overflow-hidden"
            >
              {/* Header */}
              <div className="p-6 border-b border-white/10 bg-gradient-to-r from-blue-600/10 to-purple-600/10">
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-2xl font-bold text-white mb-1">Switch Account</h2>
                    <p className="text-sm text-slate-400">Select an account to continue</p>
                  </div>
                  <button
                    onClick={onClose}
                    className="w-10 h-10 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 flex items-center justify-center transition-all"
                  >
                    <X className="w-5 h-5 text-slate-400" />
                  </button>
                </div>
              </div>

              {/* Account List */}
              <div className="p-6 space-y-4">
                {accounts.map((account) => {
                  const Icon = account.icon;
                  const isActive = currentAccount === account.id;

                  return (
                    <motion.button
                      key={account.id}
                      onClick={() => handleSwitchAccount(account.id)}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className={`w-full p-6 rounded-xl border-2 transition-all text-left ${
                        isActive
                          ? "border-blue-500 bg-blue-600/10"
                          : "border-white/10 bg-white/5 hover:border-white/20 hover:bg-white/10"
                      }`}
                    >
                      <div className="flex items-start gap-4">
                        {/* Avatar */}
                        <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${account.color} flex items-center justify-center flex-shrink-0`}>
                          <Icon className="w-7 h-7 text-white" />
                        </div>

                        {/* Account Info */}
                        <div className="flex-1">
                          <div className="flex items-start justify-between mb-2">
                            <div>
                              <h3 className="font-semibold text-white mb-1">{account.name}</h3>
                              <p className="text-sm text-slate-400">{account.email}</p>
                            </div>
                            {isActive && (
                              <div className="px-3 py-1 rounded-lg bg-green-500/10 border border-green-500/30 flex items-center gap-2">
                                <CheckCircle2 className="w-4 h-4 text-green-400" />
                                <span className="text-xs font-medium text-green-400">Active</span>
                              </div>
                            )}
                          </div>

                          <div className="flex items-center gap-3">
                            <div className="px-2 py-1 rounded-lg bg-white/5 border border-white/10">
                              <span className="text-xs font-medium text-slate-300">{account.role}</span>
                            </div>
                            <span className="text-sm text-slate-500">•</span>
                            <span className="text-sm text-slate-400">{account.description}</span>
                          </div>
                        </div>
                      </div>
                    </motion.button>
                  );
                })}
              </div>

              {/* Footer */}
              <div className="p-6 border-t border-white/10 bg-white/5">
                <div className="flex items-center justify-between">
                  <p className="text-sm text-slate-400">Need help switching accounts?</p>
                  <button className="px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-medium transition-all">
                    Contact Support
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
}
