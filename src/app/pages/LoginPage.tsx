import { motion } from "motion/react";
import { useState } from "react";
import { useNavigate } from "react-router";
import { Shield, Mail, Lock, ArrowRight, CheckCircle2, Brain, Activity, TrendingUp } from "lucide-react";

export function LoginPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);
  const [accountType, setAccountType] = useState<"admin" | "analyst">("admin");

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Store account type in localStorage
    localStorage.setItem("userAccount", accountType);
    localStorage.setItem("userEmail", email);
    localStorage.setItem("userName", accountType === "admin" ? "Admin User" : "Analyst User");
    navigate("/dashboard");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-blue-950 to-slate-950 flex items-center justify-center p-6">
      <div className="w-full max-w-6xl grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
        {/* Left Side - Illustration */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="hidden lg:block"
        >
          <div className="space-y-6">
            {/* Logo */}
            <div className="flex items-center gap-3">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-500 to-cyan-400 flex items-center justify-center">
                <Shield className="w-8 h-8 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-white">FraudGuard AI</h1>
                <p className="text-sm text-blue-400">Real-Time Protection</p>
              </div>
            </div>

            {/* Title */}
            <div className="space-y-3">
              <h2 className="text-4xl font-bold text-white leading-tight">
                Real-Time Fraud Detection Platform
              </h2>
              <p className="text-xl text-slate-300">
                Secure AI-powered transaction monitoring system
              </p>
            </div>

            {/* Features */}
            <div className="space-y-4 pt-6">
              {[
                { icon: Brain, text: "AI-Powered Detection", desc: "99.7% accuracy rate" },
                { icon: Activity, text: "Real-Time Processing", desc: "2.3ms response time" },
                { icon: TrendingUp, text: "Advanced Analytics", desc: "Comprehensive insights" },
              ].map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.2 + index * 0.1 }}
                  className="flex items-center gap-4 p-4 rounded-xl bg-white/5 border border-white/10 backdrop-blur-sm"
                >
                  <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-blue-600/20 to-cyan-600/20 flex items-center justify-center">
                    <feature.icon className="w-6 h-6 text-blue-400" />
                  </div>
                  <div>
                    <p className="font-semibold text-white">{feature.text}</p>
                    <p className="text-sm text-slate-400">{feature.desc}</p>
                  </div>
                  <CheckCircle2 className="w-5 h-5 text-green-400 ml-auto" />
                </motion.div>
              ))}
            </div>

            {/* Illustration */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 3, repeat: Infinity }}
              className="mt-8 p-6 rounded-2xl bg-gradient-to-br from-blue-600/10 to-purple-600/10 border border-blue-500/30"
            >
              <div className="flex items-center justify-between gap-4">
                <div className="text-center">
                  <p className="text-3xl font-bold text-white">847K+</p>
                  <p className="text-sm text-slate-400">Daily Transactions</p>
                </div>
                <div className="text-center">
                  <p className="text-3xl font-bold text-green-400">99.7%</p>
                  <p className="text-sm text-slate-400">Accuracy</p>
                </div>
                <div className="text-center">
                  <p className="text-3xl font-bold text-blue-400">2.3ms</p>
                  <p className="text-sm text-slate-400">Response</p>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>

        {/* Right Side - Login Card */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="w-full max-w-md mx-auto"
        >
          <div className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/10 p-8 shadow-2xl">
            {/* Header */}
            <div className="text-center mb-8">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500 to-cyan-400 flex items-center justify-center mx-auto mb-4">
                <Shield className="w-8 h-8 text-white" />
              </div>
              <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">Welcome Back</h2>
              <p className="text-slate-600 dark:text-slate-400">Sign in to your account to continue</p>
            </div>

            {/* Account Type Selection */}
            <div className="mb-6">
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-3">
                Login as:
              </label>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setAccountType("admin")}
                  className={`p-4 rounded-xl border-2 transition-all ${
                    accountType === "admin"
                      ? "border-blue-500 bg-blue-50 dark:bg-blue-950/30"
                      : "border-slate-200 dark:border-white/10 hover:border-slate-300 dark:hover:border-white/20"
                  }`}
                >
                  <Shield className={`w-6 h-6 mx-auto mb-2 ${accountType === "admin" ? "text-blue-500" : "text-slate-400"}`} />
                  <p className={`font-medium text-sm ${accountType === "admin" ? "text-blue-600 dark:text-blue-400" : "text-slate-600 dark:text-slate-400"}`}>
                    Admin
                  </p>
                </button>
                <button
                  type="button"
                  onClick={() => setAccountType("analyst")}
                  className={`p-4 rounded-xl border-2 transition-all ${
                    accountType === "analyst"
                      ? "border-blue-500 bg-blue-50 dark:bg-blue-950/30"
                      : "border-slate-200 dark:border-white/10 hover:border-slate-300 dark:hover:border-white/20"
                  }`}
                >
                  <Activity className={`w-6 h-6 mx-auto mb-2 ${accountType === "analyst" ? "text-blue-500" : "text-slate-400"}`} />
                  <p className={`font-medium text-sm ${accountType === "analyst" ? "text-blue-600 dark:text-blue-400" : "text-slate-600 dark:text-slate-400"}`}>
                    Analyst
                  </p>
                </button>
              </div>
            </div>

            {/* Login Form */}
            <form onSubmit={handleLogin} className="space-y-5">
              {/* Email */}
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                  Email Address
                </label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="admin@fraudguard.ai"
                    className="w-full pl-10 pr-4 py-3 rounded-lg border border-slate-300 dark:border-white/10 bg-white dark:bg-slate-800 text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                    required
                  />
                </div>
              </div>

              {/* Password */}
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                  Password
                </label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full pl-10 pr-4 py-3 rounded-lg border border-slate-300 dark:border-white/10 bg-white dark:bg-slate-800 text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                    required
                  />
                </div>
              </div>

              {/* Remember Me & Forgot Password */}
              <div className="flex items-center justify-between">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="w-4 h-4 rounded border-slate-300 dark:border-white/10 text-blue-600 focus:ring-blue-500"
                  />
                  <span className="text-sm text-slate-600 dark:text-slate-400">Remember me</span>
                </label>
                <button
                  type="button"
                  className="text-sm font-medium text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 transition-colors"
                >
                  Forgot Password?
                </button>
              </div>

              {/* Login Button */}
              <button
                type="submit"
                className="w-full py-3 px-4 rounded-lg bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white font-semibold flex items-center justify-center gap-2 shadow-lg shadow-blue-500/30 transition-all"
              >
                Login
                <ArrowRight className="w-5 h-5" />
              </button>
            </form>

            {/* Create Account */}
            <div className="mt-6 text-center">
              <p className="text-sm text-slate-600 dark:text-slate-400">
                Don't have an account?{" "}
                <button className="font-medium text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 transition-colors">
                  Create Account
                </button>
              </p>
            </div>

            {/* Demo Credentials */}
            <div className="mt-6 p-4 rounded-lg bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-white/10">
              <p className="text-xs font-medium text-slate-600 dark:text-slate-400 mb-2">Demo Credentials:</p>
              <p className="text-xs text-slate-500 dark:text-slate-500 font-mono">
                Email: admin@fraudguard.ai<br />
                Password: demo123
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
