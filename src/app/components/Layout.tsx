import { Outlet, Link, useLocation } from "react-router";
import { Bell, Moon, Sun, Activity, BarChart3, FileText, Brain, Database, Shield } from "lucide-react";
import { useTheme } from "next-themes";
import { motion } from "motion/react";
import { ProfileDropdown } from "./ProfileDropdown";
import { AccountSwitcher } from "./AccountSwitcher";
import { useState, useEffect } from "react";

export function Layout() {
  const location = useLocation();
  const { theme, setTheme } = useTheme();
  const [showAccountSwitcher, setShowAccountSwitcher] = useState(false);
  const [userName, setUserName] = useState("Admin User");
  const [userEmail, setUserEmail] = useState("admin@fraudguard.ai");
  const [accountType, setAccountType] = useState("admin");

  useEffect(() => {
    // Load user data from localStorage
    const storedAccount = localStorage.getItem("userAccount") || "admin";
    const storedEmail = localStorage.getItem("userEmail") || "admin@fraudguard.ai";
    const storedName = localStorage.getItem("userName") || "Admin User";
    
    setAccountType(storedAccount);
    setUserEmail(storedEmail);
    setUserName(storedName);
  }, []);

  const navigation = [
    { name: "Dashboard", path: "/dashboard", icon: BarChart3 },
    { name: "Live Monitoring", path: "/monitoring", icon: Activity },
    { name: "Transactions", path: "/transactions", icon: FileText },
    { name: "Documents", path: "/documents", icon: Database },
    { name: "AI Model", path: "/ai-model", icon: Brain },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-blue-950 to-slate-950 dark:from-slate-950 dark:via-blue-950 dark:to-slate-950 bg-white dark:bg-gradient-to-br">
      {/* Header */}
      <header className="border-b border-white/10 dark:border-white/10 border-slate-200 bg-white/80 dark:bg-slate-950/50 backdrop-blur-xl sticky top-0 z-50">
        <div className="max-w-[1800px] mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <Link to="/dashboard" className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-400 flex items-center justify-center">
                <Shield className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="font-semibold text-slate-900 dark:text-white">FraudGuard AI</h1>
                <p className="text-xs text-blue-600 dark:text-blue-400">Real-Time Protection</p>
              </div>
            </Link>

            <nav className="hidden md:flex items-center gap-2">
              {navigation.map((item) => {
                const Icon = item.icon;
                const isActive = location.pathname === item.path;
                return (
                  <Link key={item.path} to={item.path}>
                    <motion.div
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className={`px-4 py-2 rounded-lg flex items-center gap-2 transition-all ${
                        isActive
                          ? "bg-blue-600/20 text-blue-600 dark:text-blue-400 border border-blue-500/30"
                          : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/5"
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                      <span className="text-sm font-medium">{item.name}</span>
                    </motion.div>
                  </Link>
                );
              })}
            </nav>

            <div className="flex items-center gap-3">
              {/* Live Status */}
              <div className="hidden lg:flex items-center gap-2 px-3 py-1.5 rounded-full bg-green-500/10 border border-green-500/30">
                <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                <span className="text-xs font-medium text-green-500 dark:text-green-400">Live Processing</span>
              </div>

              {/* Notifications */}
              <button className="relative p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-white/5 transition-colors">
                <Bell className="w-5 h-5 text-slate-600 dark:text-slate-400" />
                <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full" />
              </button>

              {/* Theme Toggle */}
              <button
                onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-white/5 transition-colors group"
              >
                {theme === "dark" ? (
                  <Sun className="w-5 h-5 text-slate-400 group-hover:text-yellow-400 transition-colors" />
                ) : (
                  <Moon className="w-5 h-5 text-slate-600 group-hover:text-blue-600 transition-colors" />
                )}
              </button>

              {/* User Profile Dropdown */}
              <ProfileDropdown
                userName={userName}
                userEmail={userEmail}
                accountType={accountType}
                onSwitchAccount={() => setShowAccountSwitcher(true)}
              />
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-[1800px] mx-auto px-6 py-8">
        <Outlet />
      </main>

      {/* Account Switcher Modal */}
      <AccountSwitcher
        isOpen={showAccountSwitcher}
        onClose={() => setShowAccountSwitcher(false)}
        currentAccount={accountType}
      />
    </div>
  );
}