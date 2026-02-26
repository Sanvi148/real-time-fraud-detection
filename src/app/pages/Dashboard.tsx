import { motion } from "motion/react";
import {
  TrendingUp,
  Shield,
  Activity,
  Clock,
  AlertTriangle,
  CheckCircle2,
  XCircle,
  DollarSign,
  Users,
  Globe,
} from "lucide-react";
import {
  LineChart,
  Line,
  AreaChart,
  Area,
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import { useState, useEffect } from "react";
import { Link } from "react-router";

const transactionData = [
  { time: "00:00", transactions: 1200, fraud: 8 },
  { time: "04:00", transactions: 800, fraud: 5 },
  { time: "08:00", transactions: 2400, fraud: 15 },
  { time: "12:00", transactions: 3200, fraud: 22 },
  { time: "16:00", transactions: 2800, fraud: 18 },
  { time: "20:00", transactions: 2100, fraud: 12 },
];

const fraudDistribution = [
  { name: "Legitimate", value: 94.7, color: "#10b981" },
  { name: "Suspicious", value: 3.1, color: "#f59e0b" },
  { name: "Fraudulent", value: 2.2, color: "#ef4444" },
];

const hourlyFraud = [
  { hour: "00", count: 8 },
  { hour: "04", count: 5 },
  { hour: "08", count: 15 },
  { hour: "12", count: 22 },
  { hour: "16", count: 18 },
  { hour: "20", count: 12 },
];

const liveTransactions = [
  { id: "TXN-92847", amount: "$2,450.00", status: "legitimate", time: "2s ago", location: "New York, US" },
  { id: "TXN-92846", amount: "$15,890.00", status: "fraudulent", time: "5s ago", location: "Unknown" },
  { id: "TXN-92845", amount: "$890.50", status: "legitimate", time: "7s ago", location: "London, UK" },
  { id: "TXN-92844", amount: "$5,240.00", status: "suspicious", time: "10s ago", location: "Tokyo, JP" },
  { id: "TXN-92843", amount: "$1,120.00", status: "legitimate", time: "12s ago", location: "Paris, FR" },
  { id: "TXN-92842", amount: "$8,900.00", status: "suspicious", time: "15s ago", location: "Dubai, AE" },
];

export function Dashboard() {
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">Fraud Detection Dashboard</h1>
          <p className="text-slate-600 dark:text-slate-400">Real-time monitoring and analytics</p>
        </div>
        <div className="text-right">
          <p className="text-2xl font-bold text-slate-900 dark:text-white">
            {currentTime.toLocaleTimeString()}
          </p>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            {currentTime.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
          </p>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="relative rounded-2xl bg-gradient-to-br from-blue-600/10 to-cyan-600/10 border border-blue-500/30 dark:border-blue-500/30 p-6 backdrop-blur-sm overflow-hidden group hover:border-blue-500/50 transition-all"
        >
          <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/10 rounded-full blur-3xl" />
          <div className="relative">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 rounded-xl bg-blue-600/20 flex items-center justify-center">
                <Activity className="w-6 h-6 text-blue-400 dark:text-blue-400" />
              </div>
              <TrendingUp className="w-5 h-5 text-blue-400 dark:text-blue-400" />
            </div>
            <h3 className="text-sm font-medium text-slate-600 dark:text-slate-400 mb-1">Transactions Today</h3>
            <p className="text-3xl font-bold text-slate-900 dark:text-white mb-2">847,392</p>
            <p className="text-sm text-blue-600 dark:text-blue-400">+12.5% from yesterday</p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="relative rounded-2xl bg-gradient-to-br from-red-600/10 to-pink-600/10 border border-red-500/30 dark:border-red-500/30 p-6 backdrop-blur-sm overflow-hidden group hover:border-red-500/50 transition-all"
        >
          <div className="absolute top-0 right-0 w-32 h-32 bg-red-500/10 rounded-full blur-3xl" />
          <div className="relative">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 rounded-xl bg-red-600/20 flex items-center justify-center">
                <Shield className="w-6 h-6 text-red-400 dark:text-red-400" />
              </div>
              <AlertTriangle className="w-5 h-5 text-red-400 dark:text-red-400" />
            </div>
            <h3 className="text-sm font-medium text-slate-600 dark:text-slate-400 mb-1">Fraud Detected</h3>
            <p className="text-3xl font-bold text-slate-900 dark:text-white mb-2">1,847</p>
            <p className="text-sm text-red-600 dark:text-red-400">0.22% of total transactions</p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="relative rounded-2xl bg-gradient-to-br from-green-600/10 to-emerald-600/10 border border-green-500/30 dark:border-green-500/30 p-6 backdrop-blur-sm overflow-hidden group hover:border-green-500/50 transition-all"
        >
          <div className="absolute top-0 right-0 w-32 h-32 bg-green-500/10 rounded-full blur-3xl" />
          <div className="relative">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 rounded-xl bg-green-600/20 flex items-center justify-center">
                <CheckCircle2 className="w-6 h-6 text-green-400 dark:text-green-400" />
              </div>
              <TrendingUp className="w-5 h-5 text-green-400 dark:text-green-400" />
            </div>
            <h3 className="text-sm font-medium text-slate-600 dark:text-slate-400 mb-1">Detection Accuracy</h3>
            <p className="text-3xl font-bold text-slate-900 dark:text-white mb-2">99.7%</p>
            <p className="text-sm text-green-600 dark:text-green-400">Industry leading</p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="relative rounded-2xl bg-gradient-to-br from-purple-600/10 to-pink-600/10 border border-purple-500/30 dark:border-purple-500/30 p-6 backdrop-blur-sm overflow-hidden group hover:border-purple-500/50 transition-all"
        >
          <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/10 rounded-full blur-3xl" />
          <div className="relative">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 rounded-xl bg-purple-600/20 flex items-center justify-center">
                <Clock className="w-6 h-6 text-purple-400 dark:text-purple-400" />
              </div>
              <Activity className="w-5 h-5 text-purple-400 dark:text-purple-400" />
            </div>
            <h3 className="text-sm font-medium text-slate-600 dark:text-slate-400 mb-1">Avg Response Time</h3>
            <p className="text-3xl font-bold text-slate-900 dark:text-white mb-2">2.3ms</p>
            <p className="text-sm text-purple-600 dark:text-purple-400">Real-time processing</p>
          </div>
        </motion.div>
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Real-Time Transaction Graph */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="lg:col-span-2 rounded-2xl bg-white dark:bg-slate-900/50 border border-slate-200 dark:border-white/10 p-6 backdrop-blur-sm shadow-sm dark:shadow-none"
        >
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-1">Real-Time Transaction Flow</h3>
              <p className="text-sm text-slate-600 dark:text-slate-400">24-hour transaction volume and fraud detection</p>
            </div>
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-green-500/10 border border-green-500/30">
              <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
              <span className="text-xs font-medium text-green-500 dark:text-green-400">Live</span>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={transactionData}>
              <defs>
                <linearGradient id="colorTransactions" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="colorFraud" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#ef4444" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#ef4444" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#cbd5e1" className="dark:stroke-slate-700" />
              <XAxis dataKey="time" stroke="#64748b" className="dark:stroke-slate-400" />
              <YAxis stroke="#64748b" className="dark:stroke-slate-400" />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#ffffff",
                  border: "1px solid #e2e8f0",
                  borderRadius: "8px",
                }}
                className="dark:!bg-slate-800 dark:!border-slate-700"
              />
              <Legend />
              <Area
                type="monotone"
                dataKey="transactions"
                stroke="#3b82f6"
                fillOpacity={1}
                fill="url(#colorTransactions)"
                name="Transactions"
              />
              <Area
                type="monotone"
                dataKey="fraud"
                stroke="#ef4444"
                fillOpacity={1}
                fill="url(#colorFraud)"
                name="Fraud Detected"
              />
            </AreaChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Fraud Distribution Pie Chart */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="rounded-2xl bg-white dark:bg-slate-900/50 border border-slate-200 dark:border-white/10 p-6 backdrop-blur-sm shadow-sm dark:shadow-none"
        >
          <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-1">Transaction Distribution</h3>
          <p className="text-sm text-slate-600 dark:text-slate-400 mb-6">Classification breakdown</p>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie
                data={fraudDistribution}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={90}
                paddingAngle={2}
                dataKey="value"
              >
                {fraudDistribution.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  backgroundColor: "#ffffff",
                  border: "1px solid #e2e8f0",
                  borderRadius: "8px",
                }}
                className="dark:!bg-slate-800 dark:!border-slate-700"
              />
            </PieChart>
          </ResponsiveContainer>
          <div className="space-y-2 mt-4">
            {fraudDistribution.map((item, index) => (
              <div key={index} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                  <span className="text-sm text-slate-600 dark:text-slate-400">{item.name}</span>
                </div>
                <span className="text-sm font-semibold text-slate-900 dark:text-white">{item.value}%</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Bottom Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Hourly Fraud Activity */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="rounded-2xl bg-slate-900/50 border border-white/10 p-6 backdrop-blur-sm"
        >
          <h3 className="text-lg font-semibold text-white mb-1">Hourly Fraud Activity</h3>
          <p className="text-sm text-slate-400 mb-6">Fraud cases detected per hour</p>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={hourlyFraud}>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
              <XAxis dataKey="hour" stroke="#94a3b8" />
              <YAxis stroke="#94a3b8" />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#1e293b",
                  border: "1px solid #334155",
                  borderRadius: "8px",
                }}
              />
              <Bar dataKey="count" fill="#ef4444" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Live Transaction Feed */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.7 }}
          className="lg:col-span-2 rounded-2xl bg-slate-900/50 border border-white/10 p-6 backdrop-blur-sm"
        >
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-lg font-semibold text-white mb-1">Live Transaction Feed</h3>
              <p className="text-sm text-slate-400">Real-time transaction monitoring</p>
            </div>
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/30">
              <Activity className="w-4 h-4 text-blue-400 animate-pulse" />
              <span className="text-xs font-medium text-blue-400">Processing: 1,247/sec</span>
            </div>
          </div>
          <div className="space-y-3">
            {liveTransactions.map((transaction, index) => {
              const statusConfig = {
                legitimate: { bg: "bg-green-500/10", border: "border-green-500/30", text: "text-green-400", icon: CheckCircle2 },
                fraudulent: { bg: "bg-red-500/10", border: "border-red-500/30", text: "text-red-400", icon: XCircle },
                suspicious: { bg: "bg-orange-500/10", border: "border-orange-500/30", text: "text-orange-400", icon: AlertTriangle },
              };
              const config = statusConfig[transaction.status as keyof typeof statusConfig];
              const Icon = config.icon;

              return (
                <motion.div
                  key={transaction.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                  className="flex items-center justify-between p-4 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 transition-all group"
                >
                  <div className="flex items-center gap-4">
                    <div className={`w-10 h-10 rounded-lg ${config.bg} border ${config.border} flex items-center justify-center`}>
                      <Icon className={`w-5 h-5 ${config.text}`} />
                    </div>
                    <div>
                      <div className="flex items-center gap-3">
                        <Link
                          to={`/investigation/${transaction.id}`}
                          className="font-mono font-medium text-white hover:text-blue-400 transition-colors"
                        >
                          {transaction.id}
                        </Link>
                        <span className={`px-2 py-0.5 rounded text-xs font-medium ${config.bg} ${config.text} border ${config.border}`}>
                          {transaction.status}
                        </span>
                      </div>
                      <div className="flex items-center gap-4 mt-1">
                        <span className="text-sm text-slate-400 flex items-center gap-1">
                          <Globe className="w-3 h-3" />
                          {transaction.location}
                        </span>
                        <span className="text-sm text-slate-500">{transaction.time}</span>
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-lg font-bold text-white">{transaction.amount}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </div>
  );
}