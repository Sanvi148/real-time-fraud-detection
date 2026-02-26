import { motion } from "motion/react";
import { ArrowRight, Activity, Zap, Database, Brain, CheckCircle2, TrendingUp } from "lucide-react";
import { useState, useEffect } from "react";

const pipelineStages = [
  {
    id: "kafka",
    name: "Kafka Stream",
    icon: Activity,
    color: "purple",
    metrics: {
      label: "Events/sec",
      value: "1,247",
    },
  },
  {
    id: "pathway",
    name: "Pathway Engine",
    icon: Zap,
    color: "blue",
    metrics: {
      label: "Processing",
      value: "1.8ms",
    },
  },
  {
    id: "tensorflow",
    name: "TensorFlow Model",
    icon: Brain,
    color: "pink",
    metrics: {
      label: "Inference",
      value: "0.5ms",
    },
  },
  {
    id: "classifier",
    name: "Fraud Classifier",
    icon: CheckCircle2,
    color: "green",
    metrics: {
      label: "Accuracy",
      value: "99.7%",
    },
  },
];

const systemMetrics = [
  { label: "Throughput", value: "1,247 events/sec", trend: "+12.3%", color: "blue" },
  { label: "Processing Latency", value: "2.3ms avg", trend: "-5.2%", color: "green" },
  { label: "Error Rate", value: "0.001%", trend: "-0.003%", color: "emerald" },
  { label: "Success Rate", value: "99.999%", trend: "+0.001%", color: "cyan" },
];

const auditLogs = [
  { timestamp: "2026-02-26 14:23:45", event: "Transaction Processed", status: "success", details: "TXN-92847 validated successfully" },
  { timestamp: "2026-02-26 14:23:44", event: "Fraud Detected", status: "alert", details: "High-risk transaction flagged: TXN-92846" },
  { timestamp: "2026-02-26 14:23:43", event: "Model Inference", status: "success", details: "AI model prediction completed in 0.5ms" },
  { timestamp: "2026-02-26 14:23:42", event: "Data Ingestion", status: "success", details: "Batch of 150 transactions received" },
  { timestamp: "2026-02-26 14:23:41", event: "Document Updated", status: "info", details: "Fraud policy v2.3 loaded" },
  { timestamp: "2026-02-26 14:23:40", event: "System Health Check", status: "success", details: "All systems operational" },
];

export function LiveMonitoring() {
  const [activeStage, setActiveStage] = useState(0);
  const [animating, setAnimating] = useState(true);

  useEffect(() => {
    if (!animating) return;
    const interval = setInterval(() => {
      setActiveStage((prev) => (prev + 1) % pipelineStages.length);
    }, 2000);
    return () => clearInterval(interval);
  }, [animating]);

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">Live System Monitoring</h1>
          <p className="text-slate-400">Real-time streaming pipeline visualization</p>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={() => setAnimating(!animating)}
            className="px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-medium transition-all"
          >
            {animating ? "Pause Animation" : "Resume Animation"}
          </button>
          <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-green-500/10 border border-green-500/30">
            <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
            <span className="text-sm font-medium text-green-400">System Active</span>
          </div>
        </div>
      </div>

      {/* System Metrics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {systemMetrics.map((metric, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className={`rounded-2xl bg-gradient-to-br from-${metric.color}-600/10 to-${metric.color}-600/5 border border-${metric.color}-500/30 p-6 backdrop-blur-sm`}
          >
            <h3 className="text-sm font-medium text-slate-400 mb-2">{metric.label}</h3>
            <p className="text-2xl font-bold text-white mb-2">{metric.value}</p>
            <div className="flex items-center gap-2">
              <TrendingUp className={`w-4 h-4 text-${metric.color}-400`} />
              <span className={`text-sm font-medium text-${metric.color}-400`}>{metric.trend}</span>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Streaming Pipeline Visualization */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.4 }}
        className="rounded-2xl bg-slate-900/50 border border-white/10 p-8 backdrop-blur-sm"
      >
        <div className="mb-8">
          <h3 className="text-xl font-semibold text-white mb-2">Streaming Pipeline Architecture</h3>
          <p className="text-slate-400">Live data flow through the fraud detection system</p>
        </div>

        {/* Pipeline Flow */}
        <div className="relative">
          {/* Input Stage */}
          <div className="flex items-center gap-8 mb-8">
            <motion.div
              animate={{ scale: [1, 1.05, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="flex-shrink-0 w-32 h-32 rounded-2xl bg-gradient-to-br from-slate-600/20 to-slate-700/20 border border-slate-500/30 flex flex-col items-center justify-center p-4"
            >
              <Database className="w-12 h-12 text-slate-400 mb-2" />
              <p className="text-sm font-medium text-slate-300 text-center">Transaction Input</p>
            </motion.div>

            <ArrowRight className="w-8 h-8 text-blue-500 animate-pulse" />

            {/* Pipeline Stages */}
            <div className="flex-1 flex items-center gap-6">
              {pipelineStages.map((stage, index) => {
                const Icon = stage.icon;
                const isActive = activeStage === index;
                const colorClasses = {
                  purple: {
                    bg: "from-purple-600/20 to-purple-700/20",
                    border: "border-purple-500/30",
                    activeBorder: "border-purple-500",
                    text: "text-purple-400",
                    glow: "shadow-purple-500/50",
                  },
                  blue: {
                    bg: "from-blue-600/20 to-blue-700/20",
                    border: "border-blue-500/30",
                    activeBorder: "border-blue-500",
                    text: "text-blue-400",
                    glow: "shadow-blue-500/50",
                  },
                  pink: {
                    bg: "from-pink-600/20 to-pink-700/20",
                    border: "border-pink-500/30",
                    activeBorder: "border-pink-500",
                    text: "text-pink-400",
                    glow: "shadow-pink-500/50",
                  },
                  green: {
                    bg: "from-green-600/20 to-green-700/20",
                    border: "border-green-500/30",
                    activeBorder: "border-green-500",
                    text: "text-green-400",
                    glow: "shadow-green-500/50",
                  },
                };
                const colors = colorClasses[stage.color as keyof typeof colorClasses];

                return (
                  <div key={stage.id} className="flex items-center gap-6 flex-1">
                    <motion.div
                      animate={isActive ? { scale: [1, 1.1, 1], y: [0, -5, 0] } : {}}
                      transition={{ duration: 1 }}
                      className={`relative flex-1 rounded-2xl bg-gradient-to-br ${colors.bg} border-2 ${
                        isActive ? colors.activeBorder : colors.border
                      } p-6 backdrop-blur-sm ${isActive ? `shadow-xl ${colors.glow}` : ""}`}
                    >
                      <div className="flex items-center gap-4 mb-4">
                        <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${colors.bg} flex items-center justify-center`}>
                          <Icon className={`w-6 h-6 ${colors.text}`} />
                        </div>
                        <div className="flex-1">
                          <h4 className="font-semibold text-white mb-1">{stage.name}</h4>
                          <p className={`text-xs ${colors.text}`}>{stage.metrics.label}</p>
                        </div>
                      </div>
                      <div className="flex items-baseline gap-2">
                        <p className="text-2xl font-bold text-white">{stage.metrics.value}</p>
                        {isActive && (
                          <div className={`px-2 py-0.5 rounded text-xs font-medium ${colors.bg} ${colors.text} border ${colors.border}`}>
                            Active
                          </div>
                        )}
                      </div>
                      {isActive && (
                        <div className={`absolute inset-0 bg-gradient-to-br ${colors.bg} blur-2xl -z-10 opacity-50`} />
                      )}
                    </motion.div>
                    {index < pipelineStages.length - 1 && (
                      <ArrowRight className={`w-6 h-6 ${isActive ? colors.text : "text-slate-600"} transition-colors`} />
                    )}
                  </div>
                );
              })}
            </div>

            <ArrowRight className="w-8 h-8 text-green-500 animate-pulse" />

            {/* Output Stage */}
            <motion.div
              animate={{ scale: [1, 1.05, 1] }}
              transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
              className="flex-shrink-0 w-32 h-32 rounded-2xl bg-gradient-to-br from-green-600/20 to-emerald-700/20 border border-green-500/30 flex flex-col items-center justify-center p-4"
            >
              <CheckCircle2 className="w-12 h-12 text-green-400 mb-2" />
              <p className="text-sm font-medium text-green-300 text-center">Results</p>
            </motion.div>
          </div>

          {/* Status Indicators */}
          <div className="grid grid-cols-4 gap-4 mt-8 pt-8 border-t border-white/10">
            {pipelineStages.map((stage, index) => (
              <div key={stage.id} className="flex items-center gap-3">
                <div className={`w-3 h-3 rounded-full ${activeStage === index ? "bg-green-500 animate-pulse" : "bg-slate-600"}`} />
                <div>
                  <p className="text-sm font-medium text-white">{stage.name}</p>
                  <p className="text-xs text-slate-400">Status: Active</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </motion.div>

      {/* Audit Logs */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.5 }}
        className="rounded-2xl bg-slate-900/50 border border-white/10 p-6 backdrop-blur-sm"
      >
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-xl font-semibold text-white mb-1">System Audit Logs</h3>
            <p className="text-sm text-slate-400">Real-time system events and activities</p>
          </div>
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/30">
            <Activity className="w-4 h-4 text-blue-400 animate-pulse" />
            <span className="text-xs font-medium text-blue-400">Live Feed</span>
          </div>
        </div>

        <div className="space-y-2">
          {auditLogs.map((log, index) => {
            const statusConfig = {
              success: { bg: "bg-green-500/10", border: "border-green-500/30", text: "text-green-400", dot: "bg-green-500" },
              alert: { bg: "bg-red-500/10", border: "border-red-500/30", text: "text-red-400", dot: "bg-red-500" },
              info: { bg: "bg-blue-500/10", border: "border-blue-500/30", text: "text-blue-400", dot: "bg-blue-500" },
            };
            const config = statusConfig[log.status as keyof typeof statusConfig];

            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
                className="flex items-center gap-4 p-4 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 transition-all"
              >
                <div className={`w-2 h-2 rounded-full ${config.dot} animate-pulse`} />
                <span className="font-mono text-sm text-slate-400 min-w-[180px]">{log.timestamp}</span>
                <span className={`px-2 py-1 rounded text-xs font-medium ${config.bg} ${config.text} border ${config.border} min-w-[140px] text-center`}>
                  {log.event}
                </span>
                <span className="text-sm text-slate-300 flex-1">{log.details}</span>
              </motion.div>
            );
          })}
        </div>
      </motion.div>
    </div>
  );
}
