import { motion } from "motion/react";
import { useParams, Link } from "react-router";
import {
  ArrowLeft,
  AlertTriangle,
  MapPin,
  Clock,
  DollarSign,
  User,
  CreditCard,
  CheckCircle2,
  XCircle,
  TrendingUp,
  Calendar,
  Globe,
  Activity,
} from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

const featureImportance = [
  { feature: "Amount", importance: 92, value: "$15,890.00", status: "High Risk" },
  { feature: "Time", importance: 78, value: "02:34 AM", status: "Unusual" },
  { feature: "Frequency", importance: 65, value: "5 in 10 mins", status: "Abnormal" },
  { feature: "Location", importance: 58, value: "Unknown", status: "Suspicious" },
  { feature: "Velocity", importance: 45, value: "3.2x avg", status: "High" },
];

const transactionHistory = [
  { time: "14:23:40", action: "Transaction Initiated", status: "info" },
  { time: "14:23:41", action: "Data Ingested to Kafka", status: "success" },
  { time: "14:23:41", action: "Pathway Processing Started", status: "success" },
  { time: "14:23:42", action: "AI Model Inference", status: "success" },
  { time: "14:23:42", action: "High Risk Score Detected", status: "warning" },
  { time: "14:23:43", action: "Fraud Alert Triggered", status: "alert" },
];

export function FraudInvestigation() {
  const { id } = useParams();

  return (
    <div className="space-y-6">
      {/* Back Button */}
      <Link
        to="/transactions"
        className="inline-flex items-center gap-2 text-slate-400 hover:text-white transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to Transactions
      </Link>

      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <h1 className="text-3xl font-bold text-white">Transaction Investigation</h1>
            <div className="px-3 py-1 rounded-lg bg-red-500/10 border border-red-500/30 flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-red-400" />
              <span className="text-sm font-medium text-red-400">High Risk Fraud</span>
            </div>
          </div>
          <p className="text-slate-400">Case ID: {id || "TXN-92846"}</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="px-4 py-2 rounded-lg bg-red-600 hover:bg-red-700 text-white font-medium transition-all flex items-center gap-2">
            <XCircle className="w-4 h-4" />
            Confirm Fraud
          </button>
          <button className="px-4 py-2 rounded-lg bg-green-600 hover:bg-green-700 text-white font-medium transition-all flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4" />
            Dismiss Alert
          </button>
        </div>
      </div>

      {/* Transaction Summary */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Transaction Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="lg:col-span-2 rounded-2xl bg-gradient-to-br from-red-600/10 to-pink-600/10 border border-red-500/30 p-8 backdrop-blur-sm"
        >
          <div className="flex items-start justify-between mb-6">
            <div>
              <h3 className="text-xl font-semibold text-white mb-2">Transaction Summary</h3>
              <p className="text-slate-400">Detailed information about this transaction</p>
            </div>
            <div className="w-16 h-16 rounded-2xl bg-red-600/20 flex items-center justify-center">
              <AlertTriangle className="w-8 h-8 text-red-400" />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-6">
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-blue-600/20 flex items-center justify-center">
                  <DollarSign className="w-5 h-5 text-blue-400" />
                </div>
                <div>
                  <p className="text-sm text-slate-400">Amount</p>
                  <p className="text-lg font-bold text-white">$15,890.00</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-purple-600/20 flex items-center justify-center">
                  <Clock className="w-5 h-5 text-purple-400" />
                </div>
                <div>
                  <p className="text-sm text-slate-400">Timestamp</p>
                  <p className="text-lg font-bold text-white">2026-02-26 02:34:15</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-green-600/20 flex items-center justify-center">
                  <User className="w-5 h-5 text-green-400" />
                </div>
                <div>
                  <p className="text-sm text-slate-400">User ID</p>
                  <p className="text-lg font-bold text-white">USR-7832</p>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-orange-600/20 flex items-center justify-center">
                  <MapPin className="w-5 h-5 text-orange-400" />
                </div>
                <div>
                  <p className="text-sm text-slate-400">Location</p>
                  <p className="text-lg font-bold text-white">Unknown</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-pink-600/20 flex items-center justify-center">
                  <CreditCard className="w-5 h-5 text-pink-400" />
                </div>
                <div>
                  <p className="text-sm text-slate-400">Card Type</p>
                  <p className="text-lg font-bold text-white">Visa **** 8472</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-cyan-600/20 flex items-center justify-center">
                  <Globe className="w-5 h-5 text-cyan-400" />
                </div>
                <div>
                  <p className="text-sm text-slate-400">IP Address</p>
                  <p className="text-lg font-bold text-white">185.220.101.42</p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Risk Score Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="rounded-2xl bg-slate-900/50 border border-white/10 p-8 backdrop-blur-sm"
        >
          <h3 className="text-lg font-semibold text-white mb-6">Risk Assessment</h3>
          
          <div className="relative w-40 h-40 mx-auto mb-6">
            <svg className="transform -rotate-90 w-40 h-40">
              <circle
                cx="80"
                cy="80"
                r="70"
                stroke="currentColor"
                strokeWidth="12"
                fill="transparent"
                className="text-slate-800"
              />
              <circle
                cx="80"
                cy="80"
                r="70"
                stroke="currentColor"
                strokeWidth="12"
                fill="transparent"
                strokeDasharray={440}
                strokeDashoffset={440 - (440 * 94) / 100}
                className="text-red-500"
                strokeLinecap="round"
              />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center flex-col">
              <span className="text-4xl font-bold text-white">94</span>
              <span className="text-sm text-slate-400">/100</span>
            </div>
          </div>

          <div className="space-y-3">
            <div className="p-3 rounded-lg bg-red-500/10 border border-red-500/30">
              <p className="text-sm font-medium text-red-400">Fraud Probability: 94%</p>
            </div>
            <div className="p-3 rounded-lg bg-orange-500/10 border border-orange-500/30">
              <p className="text-sm font-medium text-orange-400">Confidence Level: High</p>
            </div>
            <div className="p-3 rounded-lg bg-blue-500/10 border border-blue-500/30">
              <p className="text-sm font-medium text-blue-400">Model: TensorFlow v2.3</p>
            </div>
          </div>
        </motion.div>
      </div>

      {/* AI Explanation Panel */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="rounded-2xl bg-slate-900/50 border border-white/10 p-8 backdrop-blur-sm"
      >
        <div className="flex items-center gap-3 mb-6">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-600/20 to-pink-600/20 flex items-center justify-center">
            <Activity className="w-6 h-6 text-purple-400" />
          </div>
          <div>
            <h3 className="text-xl font-semibold text-white">AI Analysis Explanation</h3>
            <p className="text-sm text-slate-400">Why this transaction was flagged as fraudulent</p>
          </div>
        </div>

        <div className="p-6 rounded-xl bg-gradient-to-r from-red-600/10 to-orange-600/10 border border-red-500/30 mb-6">
          <p className="text-slate-300 leading-relaxed">
            This transaction has been flagged as <span className="text-red-400 font-semibold">highly fraudulent</span> due to multiple risk factors. 
            The transaction amount of <span className="text-white font-semibold">$15,890.00</span> is significantly higher than the user's typical spending pattern. 
            Additionally, the transaction occurred at an <span className="text-orange-400 font-semibold">unusual time</span> (02:34 AM) 
            from an <span className="text-red-400 font-semibold">unknown location</span>. The user has made 
            <span className="text-orange-400 font-semibold"> 5 transactions within 10 minutes</span>, which is abnormal behavior.
          </p>
        </div>

        <h4 className="text-lg font-semibold text-white mb-4">Feature Importance Analysis</h4>
        <div className="space-y-4">
          {featureImportance.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3, delay: index * 0.1 }}
              className="p-4 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 transition-all"
            >
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-4 flex-1">
                  <span className="text-sm font-medium text-white min-w-[100px]">{feature.feature}</span>
                  <div className="flex-1">
                    <div className="h-3 rounded-full bg-white/10 overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${feature.importance}%` }}
                        transition={{ duration: 1, delay: index * 0.1 }}
                        className="h-full bg-gradient-to-r from-red-500 to-orange-500"
                      />
                    </div>
                  </div>
                  <span className="text-sm font-semibold text-white min-w-[50px] text-right">{feature.importance}%</span>
                </div>
                <div className="ml-6 flex items-center gap-3">
                  <span className="text-sm text-slate-400 min-w-[120px]">{feature.value}</span>
                  <span className="px-2 py-1 rounded text-xs font-medium bg-red-500/10 text-red-400 border border-red-500/30">
                    {feature.status}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Transaction Timeline */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.3 }}
        className="rounded-2xl bg-slate-900/50 border border-white/10 p-8 backdrop-blur-sm"
      >
        <h3 className="text-xl font-semibold text-white mb-6">Processing Timeline</h3>
        <div className="space-y-4">
          {transactionHistory.map((event, index) => {
            const statusConfig = {
              success: { bg: "bg-green-500/10", border: "border-green-500/30", text: "text-green-400", dot: "bg-green-500" },
              warning: { bg: "bg-orange-500/10", border: "border-orange-500/30", text: "text-orange-400", dot: "bg-orange-500" },
              alert: { bg: "bg-red-500/10", border: "border-red-500/30", text: "text-red-400", dot: "bg-red-500" },
              info: { bg: "bg-blue-500/10", border: "border-blue-500/30", text: "text-blue-400", dot: "bg-blue-500" },
            };
            const config = statusConfig[event.status as keyof typeof statusConfig];

            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
                className="flex items-center gap-4"
              >
                <div className="flex flex-col items-center">
                  <div className={`w-4 h-4 rounded-full ${config.dot} ${index === transactionHistory.length - 1 ? '' : 'mb-2'}`} />
                  {index < transactionHistory.length - 1 && (
                    <div className="w-0.5 h-8 bg-white/10" />
                  )}
                </div>
                <div className="flex-1 flex items-center gap-4 p-4 rounded-xl bg-white/5 border border-white/10">
                  <span className="font-mono text-sm text-slate-400 min-w-[100px]">{event.time}</span>
                  <span className="flex-1 text-white">{event.action}</span>
                  <span className={`px-3 py-1 rounded-lg ${config.bg} ${config.text} border ${config.border} text-sm font-medium`}>
                    {event.status}
                  </span>
                </div>
              </motion.div>
            );
          })}
        </div>
      </motion.div>
    </div>
  );
}
