import { motion } from "motion/react";
import { Search, Filter, Download, CheckCircle2, XCircle, AlertTriangle, Globe, DollarSign } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router";
import { Progress } from "../components/ui/progress";

const transactions = [
  { id: "TXN-92847", amount: 2450.00, time: "14:23:45", location: "New York, US", riskScore: 12, classification: "legitimate", userId: "USR-4521" },
  { id: "TXN-92846", amount: 15890.00, time: "14:23:40", location: "Unknown", riskScore: 94, classification: "fraudulent", userId: "USR-7832" },
  { id: "TXN-92845", amount: 890.50, time: "14:23:38", location: "London, UK", riskScore: 8, classification: "legitimate", userId: "USR-2341" },
  { id: "TXN-92844", amount: 5240.00, time: "14:23:35", location: "Tokyo, JP", riskScore: 58, classification: "suspicious", userId: "USR-9921" },
  { id: "TXN-92843", amount: 1120.00, time: "14:23:32", location: "Paris, FR", riskScore: 15, classification: "legitimate", userId: "USR-1123" },
  { id: "TXN-92842", amount: 8900.00, time: "14:23:28", location: "Dubai, AE", riskScore: 62, classification: "suspicious", userId: "USR-5643" },
  { id: "TXN-92841", amount: 450.00, time: "14:23:25", location: "Berlin, DE", riskScore: 10, classification: "legitimate", userId: "USR-8821" },
  { id: "TXN-92840", amount: 23500.00, time: "14:23:20", location: "Unknown", riskScore: 98, classification: "fraudulent", userId: "USR-3394" },
  { id: "TXN-92839", amount: 3200.00, time: "14:23:18", location: "Sydney, AU", riskScore: 22, classification: "legitimate", userId: "USR-6652" },
  { id: "TXN-92838", amount: 7850.00, time: "14:23:15", location: "Singapore, SG", riskScore: 48, classification: "suspicious", userId: "USR-4489" },
];

export function TransactionAnalysis() {
  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");
  const [sortBy, setSortBy] = useState("time");

  const filteredTransactions = transactions.filter((txn) => {
    const matchesSearch = txn.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      txn.location.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterStatus === "all" || txn.classification === filterStatus;
    return matchesSearch && matchesFilter;
  });

  const statusConfig = {
    legitimate: { bg: "bg-green-500/10", border: "border-green-500/30", text: "text-green-400", icon: CheckCircle2 },
    fraudulent: { bg: "bg-red-500/10", border: "border-red-500/30", text: "text-red-400", icon: XCircle },
    suspicious: { bg: "bg-orange-500/10", border: "border-orange-500/30", text: "text-orange-400", icon: AlertTriangle },
  };

  const getRiskColor = (score: number) => {
    if (score < 30) return "bg-green-500";
    if (score < 60) return "bg-orange-500";
    return "bg-red-500";
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">Transaction Analysis</h1>
          <p className="text-slate-400">Comprehensive transaction monitoring and classification</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-medium transition-all">
          <Download className="w-4 h-4" />
          Export Data
        </button>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="rounded-2xl bg-slate-900/50 border border-white/10 p-6 backdrop-blur-sm"
        >
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-sm font-medium text-slate-400">Total Transactions</h3>
            <div className="w-8 h-8 rounded-lg bg-blue-600/20 flex items-center justify-center">
              <DollarSign className="w-4 h-4 text-blue-400" />
            </div>
          </div>
          <p className="text-2xl font-bold text-white">847,392</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="rounded-2xl bg-gradient-to-br from-green-600/10 to-green-600/5 border border-green-500/30 p-6 backdrop-blur-sm"
        >
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-sm font-medium text-slate-400">Legitimate</h3>
            <CheckCircle2 className="w-5 h-5 text-green-400" />
          </div>
          <p className="text-2xl font-bold text-white">802,456</p>
          <p className="text-sm text-green-400 mt-1">94.7%</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="rounded-2xl bg-gradient-to-br from-orange-600/10 to-orange-600/5 border border-orange-500/30 p-6 backdrop-blur-sm"
        >
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-sm font-medium text-slate-400">Suspicious</h3>
            <AlertTriangle className="w-5 h-5 text-orange-400" />
          </div>
          <p className="text-2xl font-bold text-white">26,289</p>
          <p className="text-sm text-orange-400 mt-1">3.1%</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="rounded-2xl bg-gradient-to-br from-red-600/10 to-red-600/5 border border-red-500/30 p-6 backdrop-blur-sm"
        >
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-sm font-medium text-slate-400">Fraudulent</h3>
            <XCircle className="w-5 h-5 text-red-400" />
          </div>
          <p className="text-2xl font-bold text-white">18,647</p>
          <p className="text-sm text-red-400 mt-1">2.2%</p>
        </motion.div>
      </div>

      {/* Filters and Search */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.4 }}
        className="rounded-2xl bg-slate-900/50 border border-white/10 p-6 backdrop-blur-sm"
      >
        <div className="flex flex-col md:flex-row gap-4">
          {/* Search */}
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
            <input
              type="text"
              placeholder="Search by Transaction ID or Location..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 rounded-lg bg-white/5 border border-white/10 text-white placeholder:text-slate-400 focus:outline-none focus:border-blue-500/50 transition-all"
            />
          </div>

          {/* Filter by Status */}
          <div className="flex items-center gap-3">
            <Filter className="w-5 h-5 text-slate-400" />
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-white focus:outline-none focus:border-blue-500/50 transition-all"
            >
              <option value="all">All Status</option>
              <option value="legitimate">Legitimate</option>
              <option value="suspicious">Suspicious</option>
              <option value="fraudulent">Fraudulent</option>
            </select>
          </div>

          {/* Sort */}
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-white focus:outline-none focus:border-blue-500/50 transition-all"
          >
            <option value="time">Sort by Time</option>
            <option value="amount">Sort by Amount</option>
            <option value="risk">Sort by Risk Score</option>
          </select>
        </div>
      </motion.div>

      {/* Transaction Table */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.5 }}
        className="rounded-2xl bg-slate-900/50 border border-white/10 backdrop-blur-sm overflow-hidden"
      >
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-white/10 bg-white/5">
                <th className="text-left px-6 py-4 text-sm font-semibold text-slate-300">Transaction ID</th>
                <th className="text-left px-6 py-4 text-sm font-semibold text-slate-300">Amount</th>
                <th className="text-left px-6 py-4 text-sm font-semibold text-slate-300">Time</th>
                <th className="text-left px-6 py-4 text-sm font-semibold text-slate-300">Location</th>
                <th className="text-left px-6 py-4 text-sm font-semibold text-slate-300">User ID</th>
                <th className="text-left px-6 py-4 text-sm font-semibold text-slate-300">Risk Score</th>
                <th className="text-left px-6 py-4 text-sm font-semibold text-slate-300">Classification</th>
                <th className="text-left px-6 py-4 text-sm font-semibold text-slate-300">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredTransactions.map((transaction, index) => {
                const config = statusConfig[transaction.classification as keyof typeof statusConfig];
                const Icon = config.icon;

                return (
                  <motion.tr
                    key={transaction.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: index * 0.05 }}
                    className="border-b border-white/5 hover:bg-white/5 transition-colors"
                  >
                    <td className="px-6 py-4">
                      <Link
                        to={`/investigation/${transaction.id}`}
                        className="font-mono text-blue-400 hover:text-blue-300 transition-colors"
                      >
                        {transaction.id}
                      </Link>
                    </td>
                    <td className="px-6 py-4">
                      <span className="font-semibold text-white">${transaction.amount.toLocaleString()}</span>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-slate-300">{transaction.time}</span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <Globe className="w-4 h-4 text-slate-400" />
                        <span className="text-slate-300">{transaction.location}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="font-mono text-sm text-slate-400">{transaction.userId}</span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="w-32">
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-sm font-medium text-white">{transaction.riskScore}</span>
                          <span className="text-xs text-slate-400">/100</span>
                        </div>
                        <div className="h-2 rounded-full bg-white/10 overflow-hidden">
                          <div
                            className={`h-full ${getRiskColor(transaction.riskScore)} transition-all duration-300`}
                            style={{ width: `${transaction.riskScore}%` }}
                          />
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-lg ${config.bg} border ${config.border}`}>
                        <Icon className={`w-4 h-4 ${config.text}`} />
                        <span className={`text-sm font-medium ${config.text} capitalize`}>
                          {transaction.classification}
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <Link
                        to={`/investigation/${transaction.id}`}
                        className="px-3 py-1.5 rounded-lg bg-blue-600/20 hover:bg-blue-600/30 border border-blue-500/30 text-blue-400 text-sm font-medium transition-all"
                      >
                        Investigate
                      </Link>
                    </td>
                  </motion.tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="flex items-center justify-between px-6 py-4 border-t border-white/10 bg-white/5">
          <p className="text-sm text-slate-400">
            Showing {filteredTransactions.length} of 847,392 transactions
          </p>
          <div className="flex items-center gap-2">
            <button className="px-4 py-2 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-white font-medium transition-all">
              Previous
            </button>
            <button className="px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-medium transition-all">
              Next
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
