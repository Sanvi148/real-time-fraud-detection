import { motion } from "motion/react";
import {
  Brain,
  TrendingUp,
  CheckCircle2,
  Activity,
  Zap,
  Target,
  BarChart3,
  Award,
} from "lucide-react";
import {
  LineChart,
  Line,
  AreaChart,
  Area,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";

const performanceHistory = [
  { epoch: 1, accuracy: 85.2, precision: 82.1, recall: 88.4, f1: 85.1 },
  { epoch: 5, accuracy: 91.3, precision: 89.5, recall: 92.8, f1: 91.1 },
  { epoch: 10, accuracy: 95.7, precision: 94.2, recall: 96.9, f1: 95.5 },
  { epoch: 15, accuracy: 97.8, precision: 96.9, recall: 98.5, f1: 97.7 },
  { epoch: 20, accuracy: 98.9, precision: 98.3, recall: 99.2, f1: 98.7 },
  { epoch: 25, accuracy: 99.4, precision: 99.1, recall: 99.6, f1: 99.3 },
  { epoch: 30, accuracy: 99.7, precision: 99.5, recall: 99.8, f1: 99.6 },
];

const modelMetrics = [
  { metric: "Accuracy", value: 99.7 },
  { metric: "Precision", value: 99.5 },
  { metric: "Recall", value: 99.8 },
  { metric: "F1 Score", value: 99.6 },
  { metric: "Specificity", value: 99.4 },
];

const rocData = [
  { fpr: 0, tpr: 0 },
  { fpr: 0.001, tpr: 0.85 },
  { fpr: 0.002, tpr: 0.92 },
  { fpr: 0.005, tpr: 0.96 },
  { fpr: 0.01, tpr: 0.98 },
  { fpr: 0.02, tpr: 0.992 },
  { fpr: 0.05, tpr: 0.998 },
  { fpr: 1, tpr: 1 },
];

const confidenceDistribution = [
  { range: "0-20%", count: 145 },
  { range: "20-40%", count: 289 },
  { range: "40-60%", count: 523 },
  { range: "60-80%", count: 1247 },
  { range: "80-100%", count: 3842 },
];

export function AIModel() {
  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <h1 className="text-3xl font-bold text-white">AI Model Performance</h1>
            <div className="px-3 py-1 rounded-lg bg-green-500/10 border border-green-500/30 flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
              <span className="text-sm font-medium text-green-400">Model Status: Active</span>
            </div>
          </div>
          <p className="text-slate-400">TensorFlow 2.3 - Fraud Detection Neural Network</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-medium transition-all">
          <Activity className="w-4 h-4" />
          Retrain Model
        </button>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {[
          { label: "Accuracy", value: "99.7%", icon: Target, color: "green", trend: "+0.3%" },
          { label: "Precision", value: "99.5%", icon: CheckCircle2, color: "blue", trend: "+0.2%" },
          { label: "Recall", value: "99.8%", icon: TrendingUp, color: "purple", trend: "+0.4%" },
          { label: "F1 Score", value: "99.6%", icon: Award, color: "pink", trend: "+0.3%" },
        ].map((metric, index) => {
          const Icon = metric.icon;
          return (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`relative rounded-2xl bg-gradient-to-br from-${metric.color}-600/10 to-${metric.color}-600/5 border border-${metric.color}-500/30 p-6 backdrop-blur-sm overflow-hidden group hover:border-${metric.color}-500/50 transition-all`}
            >
              <div className={`absolute top-0 right-0 w-32 h-32 bg-${metric.color}-500/10 rounded-full blur-3xl`} />
              <div className="relative">
                <div className="flex items-center justify-between mb-4">
                  <div className={`w-12 h-12 rounded-xl bg-${metric.color}-600/20 flex items-center justify-center`}>
                    <Icon className={`w-6 h-6 text-${metric.color}-400`} />
                  </div>
                  <div className={`px-2 py-1 rounded-lg bg-${metric.color}-500/10 border border-${metric.color}-500/30`}>
                    <span className={`text-xs font-medium text-${metric.color}-400`}>{metric.trend}</span>
                  </div>
                </div>
                <h3 className="text-sm font-medium text-slate-400 mb-1">{metric.label}</h3>
                <p className="text-3xl font-bold text-white">{metric.value}</p>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Charts Row 1 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Performance History */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="rounded-2xl bg-slate-900/50 border border-white/10 p-6 backdrop-blur-sm"
        >
          <div className="mb-6">
            <h3 className="text-xl font-semibold text-white mb-1">Training Performance History</h3>
            <p className="text-sm text-slate-400">Model accuracy improvement over training epochs</p>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={performanceHistory}>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
              <XAxis dataKey="epoch" stroke="#94a3b8" label={{ value: "Epoch", position: "insideBottom", offset: -5 }} />
              <YAxis stroke="#94a3b8" domain={[80, 100]} />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#1e293b",
                  border: "1px solid #334155",
                  borderRadius: "8px",
                }}
              />
              <Legend />
              <Line type="monotone" dataKey="accuracy" stroke="#10b981" strokeWidth={2} name="Accuracy" dot={{ fill: "#10b981" }} />
              <Line type="monotone" dataKey="precision" stroke="#3b82f6" strokeWidth={2} name="Precision" dot={{ fill: "#3b82f6" }} />
              <Line type="monotone" dataKey="recall" stroke="#a855f7" strokeWidth={2} name="Recall" dot={{ fill: "#a855f7" }} />
              <Line type="monotone" dataKey="f1" stroke="#ec4899" strokeWidth={2} name="F1 Score" dot={{ fill: "#ec4899" }} />
            </LineChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Radar Chart - Model Metrics */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="rounded-2xl bg-slate-900/50 border border-white/10 p-6 backdrop-blur-sm"
        >
          <div className="mb-6">
            <h3 className="text-xl font-semibold text-white mb-1">Model Performance Radar</h3>
            <p className="text-sm text-slate-400">Comprehensive metrics visualization</p>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <RadarChart data={modelMetrics}>
              <PolarGrid stroke="#334155" />
              <PolarAngleAxis dataKey="metric" stroke="#94a3b8" />
              <PolarRadiusAxis domain={[0, 100]} stroke="#94a3b8" />
              <Radar name="Performance" dataKey="value" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.3} />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#1e293b",
                  border: "1px solid #334155",
                  borderRadius: "8px",
                }}
              />
            </RadarChart>
          </ResponsiveContainer>
        </motion.div>
      </div>

      {/* Charts Row 2 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* ROC Curve */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="rounded-2xl bg-slate-900/50 border border-white/10 p-6 backdrop-blur-sm"
        >
          <div className="mb-6">
            <h3 className="text-xl font-semibold text-white mb-1">ROC Curve</h3>
            <p className="text-sm text-slate-400">Receiver Operating Characteristic - AUC: 0.998</p>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={rocData}>
              <defs>
                <linearGradient id="rocGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
              <XAxis dataKey="fpr" stroke="#94a3b8" label={{ value: "False Positive Rate", position: "insideBottom", offset: -5 }} />
              <YAxis stroke="#94a3b8" label={{ value: "True Positive Rate", angle: -90, position: "insideLeft" }} />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#1e293b",
                  border: "1px solid #334155",
                  borderRadius: "8px",
                }}
              />
              <Area
                type="monotone"
                dataKey="tpr"
                stroke="#3b82f6"
                strokeWidth={3}
                fillOpacity={1}
                fill="url(#rocGradient)"
                name="ROC Curve"
              />
              <Line type="monotone" data={[{ fpr: 0, tpr: 0 }, { fpr: 1, tpr: 1 }]} dataKey="tpr" stroke="#94a3b8" strokeDasharray="5 5" />
            </AreaChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Model Confidence Distribution */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.7 }}
          className="rounded-2xl bg-slate-900/50 border border-white/10 p-6 backdrop-blur-sm"
        >
          <div className="mb-6">
            <h3 className="text-xl font-semibold text-white mb-1">Prediction Confidence Distribution</h3>
            <p className="text-sm text-slate-400">Model confidence levels across predictions</p>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={confidenceDistribution}>
              <defs>
                <linearGradient id="confidenceGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#10b981" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
              <XAxis dataKey="range" stroke="#94a3b8" />
              <YAxis stroke="#94a3b8" />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#1e293b",
                  border: "1px solid #334155",
                  borderRadius: "8px",
                }}
              />
              <Area
                type="monotone"
                dataKey="count"
                stroke="#10b981"
                strokeWidth={2}
                fillOpacity={1}
                fill="url(#confidenceGradient)"
                name="Predictions"
              />
            </AreaChart>
          </ResponsiveContainer>
        </motion.div>
      </div>

      {/* Model Information */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.8 }}
        className="grid grid-cols-1 md:grid-cols-2 gap-6"
      >
        {/* Model Architecture */}
        <div className="rounded-2xl bg-slate-900/50 border border-white/10 p-6 backdrop-blur-sm">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-600/20 to-purple-600/20 flex items-center justify-center">
              <Brain className="w-6 h-6 text-blue-400" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-white">Model Architecture</h3>
              <p className="text-sm text-slate-400">Neural network configuration</p>
            </div>
          </div>

          <div className="space-y-4">
            {[
              { label: "Framework", value: "TensorFlow 2.3" },
              { label: "Architecture", value: "Deep Neural Network" },
              { label: "Input Features", value: "47 dimensions" },
              { label: "Hidden Layers", value: "4 layers (256, 128, 64, 32)" },
              { label: "Activation", value: "ReLU + Sigmoid" },
              { label: "Optimizer", value: "Adam (lr=0.001)" },
              { label: "Loss Function", value: "Binary Cross-Entropy" },
              { label: "Regularization", value: "Dropout (0.3) + L2" },
            ].map((item, index) => (
              <div key={index} className="flex items-center justify-between p-3 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 transition-all">
                <span className="text-sm text-slate-400">{item.label}</span>
                <span className="text-sm font-medium text-white">{item.value}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Training Information */}
        <div className="rounded-2xl bg-slate-900/50 border border-white/10 p-6 backdrop-blur-sm">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-green-600/20 to-emerald-600/20 flex items-center justify-center">
              <BarChart3 className="w-6 h-6 text-green-400" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-white">Training Information</h3>
              <p className="text-sm text-slate-400">Dataset and training details</p>
            </div>
          </div>

          <div className="space-y-4">
            {[
              { label: "Training Dataset", value: "2.4M transactions" },
              { label: "Validation Split", value: "20% (480K)" },
              { label: "Test Dataset", value: "600K transactions" },
              { label: "Fraud Samples", value: "52,800 (2.2%)" },
              { label: "Training Duration", value: "4.2 hours" },
              { label: "Epochs", value: "30 epochs" },
              { label: "Batch Size", value: "512" },
              { label: "Last Trained", value: "2026-02-20 08:30" },
            ].map((item, index) => (
              <div key={index} className="flex items-center justify-between p-3 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 transition-all">
                <span className="text-sm text-slate-400">{item.label}</span>
                <span className="text-sm font-medium text-white">{item.value}</span>
              </div>
            ))}
          </div>
        </div>
      </motion.div>

      {/* Performance Summary */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.9 }}
        className="rounded-2xl bg-gradient-to-br from-green-600/10 to-emerald-600/10 border border-green-500/30 p-8 backdrop-blur-sm"
      >
        <div className="flex items-start gap-6">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-green-600/20 to-emerald-600/20 flex items-center justify-center flex-shrink-0">
            <CheckCircle2 className="w-8 h-8 text-green-400" />
          </div>
          <div className="flex-1">
            <h3 className="text-xl font-semibold text-white mb-2">Model Performance Summary</h3>
            <p className="text-slate-300 leading-relaxed mb-4">
              The fraud detection model demonstrates exceptional performance with <span className="text-green-400 font-semibold">99.7% accuracy</span> and 
              a <span className="text-green-400 font-semibold">99.8% recall rate</span>, ensuring minimal false negatives. 
              The model processes transactions in <span className="text-blue-400 font-semibold">0.5ms</span> and has been trained on 
              <span className="text-purple-400 font-semibold"> 2.4 million transactions</span> with continuous learning capabilities. 
              The ROC curve shows an AUC of <span className="text-pink-400 font-semibold">0.998</span>, indicating excellent discrimination between fraud and legitimate transactions.
            </p>
            <div className="grid grid-cols-4 gap-6">
              <div>
                <p className="text-sm text-slate-400">Deployment</p>
                <div className="flex items-center gap-2 mt-1">
                  <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                  <span className="text-sm font-medium text-green-400">Production</span>
                </div>
              </div>
              <div>
                <p className="text-sm text-slate-400">Inference Time</p>
                <p className="text-sm font-medium text-white mt-1">0.5ms avg</p>
              </div>
              <div>
                <p className="text-sm text-slate-400">Daily Predictions</p>
                <p className="text-sm font-medium text-white mt-1">847K+</p>
              </div>
              <div>
                <p className="text-sm text-slate-400">Model Version</p>
                <p className="text-sm font-medium text-white mt-1">v2.3.0</p>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
