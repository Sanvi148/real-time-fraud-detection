import { Link } from "react-router";
import { motion } from "motion/react";
import {
  ArrowRight,
  Shield,
  Zap,
  Brain,
  Database,
  Activity,
  CheckCircle2,
  TrendingUp,
  Lock,
  Globe,
} from "lucide-react";

export function LandingPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-blue-950 to-slate-950 text-white overflow-hidden">
      {/* Header */}
      <header className="border-b border-white/10 bg-slate-950/50 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-6 py-5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-400 flex items-center justify-center">
                <Shield className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="font-bold text-xl">FraudGuard AI</h1>
                <p className="text-xs text-blue-400">Real-Time Protection</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <Link
                to="/dashboard"
                className="px-6 py-2.5 rounded-lg bg-blue-600 hover:bg-blue-700 font-medium transition-all"
              >
                View Dashboard
              </Link>
              <Link
                to="/"
                className="px-6 py-2.5 rounded-lg bg-slate-700 hover:bg-slate-600 font-medium transition-all"
              >
                Login
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative max-w-7xl mx-auto px-6 pt-20 pb-32">
        <div className="text-center max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-600/20 border border-blue-500/30 mb-6">
              <Zap className="w-4 h-4 text-blue-400" />
              <span className="text-sm font-medium text-blue-300">Powered by Advanced AI & Streaming</span>
            </div>
            
            <h1 className="text-6xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-white via-blue-100 to-cyan-300 bg-clip-text text-transparent leading-tight">
              AI-Powered Real-Time
              <br />
              Fraud Detection
            </h1>
            
            <p className="text-xl text-slate-300 mb-10 leading-relaxed">
              Detect fraudulent financial transactions in milliseconds using intelligent streaming AI.
              <br />
              Protect your business with machine learning and real-time data processing.
            </p>
            
            <div className="flex items-center justify-center gap-4">
              <Link to="/dashboard">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-8 py-4 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 font-semibold flex items-center gap-2 shadow-lg shadow-blue-500/50"
                >
                  Try Demo <ArrowRight className="w-5 h-5" />
                </motion.button>
              </Link>
              <Link to="/dashboard">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-8 py-4 rounded-xl bg-white/5 hover:bg-white/10 font-semibold border border-white/10 backdrop-blur-sm"
                >
                  View Dashboard
                </motion.button>
              </Link>
            </div>
          </motion.div>

          {/* Illustration */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="mt-16 relative"
          >
            <div className="relative rounded-2xl border border-white/10 bg-slate-900/50 backdrop-blur-xl p-8 shadow-2xl">
              <div className="flex items-center justify-between gap-4">
                <motion.div
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 3, repeat: Infinity }}
                  className="flex-1 p-6 rounded-xl bg-gradient-to-br from-blue-600/20 to-cyan-600/20 border border-blue-500/30"
                >
                  <Activity className="w-12 h-12 text-blue-400 mb-3" />
                  <p className="text-sm font-medium text-blue-300">Live Transactions</p>
                  <p className="text-2xl font-bold mt-1">1,247/sec</p>
                </motion.div>

                <ArrowRight className="w-8 h-8 text-blue-400" />

                <motion.div
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 3, repeat: Infinity, delay: 0.5 }}
                  className="flex-1 p-6 rounded-xl bg-gradient-to-br from-purple-600/20 to-pink-600/20 border border-purple-500/30"
                >
                  <Brain className="w-12 h-12 text-purple-400 mb-3" />
                  <p className="text-sm font-medium text-purple-300">AI Analysis</p>
                  <p className="text-2xl font-bold mt-1">2.3ms</p>
                </motion.div>

                <ArrowRight className="w-8 h-8 text-purple-400" />

                <motion.div
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 3, repeat: Infinity, delay: 1 }}
                  className="flex-1 p-6 rounded-xl bg-gradient-to-br from-green-600/20 to-emerald-600/20 border border-green-500/30"
                >
                  <CheckCircle2 className="w-12 h-12 text-green-400 mb-3" />
                  <p className="text-sm font-medium text-green-300">Fraud Detected</p>
                  <p className="text-2xl font-bold mt-1">99.7%</p>
                </motion.div>
              </div>
            </div>

            {/* Glow Effect */}
            <div className="absolute inset-0 bg-gradient-to-r from-blue-600/20 to-purple-600/20 blur-3xl -z-10" />
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">Powerful Features</h2>
          <p className="text-xl text-slate-400">
            Everything you need to detect and prevent fraud in real-time
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            {
              icon: Zap,
              title: "Real-Time Processing",
              description: "Process thousands of transactions per second with sub-millisecond latency",
              color: "from-yellow-500 to-orange-500",
            },
            {
              icon: Brain,
              title: "AI Fraud Detection",
              description: "Advanced machine learning models trained on millions of fraud patterns",
              color: "from-purple-500 to-pink-500",
            },
            {
              icon: Activity,
              title: "Kafka Streaming Pipeline",
              description: "Reliable, scalable event streaming architecture for high-volume data",
              color: "from-blue-500 to-cyan-500",
            },
            {
              icon: Lock,
              title: "Exactly-Once Processing",
              description: "Guaranteed delivery and processing of every transaction without duplicates",
              color: "from-green-500 to-emerald-500",
            },
            {
              icon: Database,
              title: "Document Store Integration",
              description: "Pathway document store for fraud policies and sanction lists",
              color: "from-red-500 to-pink-500",
            },
            {
              icon: TrendingUp,
              title: "99.7% Accuracy",
              description: "Industry-leading detection rates with minimal false positives",
              color: "from-indigo-500 to-purple-500",
            },
          ].map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group p-6 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/10 backdrop-blur-sm transition-all hover:border-white/20"
            >
              <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                <feature.icon className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
              <p className="text-slate-400">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Architecture Section */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">System Architecture</h2>
          <p className="text-xl text-slate-400">
            Enterprise-grade streaming architecture powered by Kafka + AI + Pathway
          </p>
        </div>

        <div className="relative rounded-2xl border border-white/10 bg-slate-900/50 backdrop-blur-xl p-12">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            {[
              { label: "Transaction Input", icon: Globe, color: "blue" },
              { label: "Kafka Stream", icon: Activity, color: "purple" },
              { label: "AI Model", icon: Brain, color: "pink" },
              { label: "Fraud Detection", icon: Shield, color: "green" },
              { label: "Database", icon: Database, color: "cyan" },
            ].map((step, index) => (
              <div key={index} className="flex items-center gap-6">
                <motion.div
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ duration: 2, repeat: Infinity, delay: index * 0.4 }}
                  className="relative"
                >
                  <div className={`w-20 h-20 rounded-2xl bg-gradient-to-br from-${step.color}-600/20 to-${step.color}-600/10 border border-${step.color}-500/30 flex items-center justify-center`}>
                    <step.icon className={`w-10 h-10 text-${step.color}-400`} />
                  </div>
                  <div className={`absolute inset-0 bg-${step.color}-500/20 blur-xl rounded-2xl -z-10`} />
                </motion.div>
                {index < 4 && (
                  <ArrowRight className="w-6 h-6 text-slate-600 hidden md:block" />
                )}
              </div>
            ))}
          </div>
          <div className="grid grid-cols-5 gap-4 mt-8">
            {[
              "Transaction Input",
              "Kafka Stream",
              "AI Model",
              "Fraud Detection",
              "Database",
            ].map((label, index) => (
              <p key={index} className="text-center text-sm text-slate-400">
                {label}
              </p>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">How It Works</h2>
          <p className="text-xl text-slate-400">Simple, fast, and intelligent</p>
        </div>

        <div className="grid md:grid-cols-4 gap-6">
          {[
            {
              step: "01",
              title: "Transaction Arrives",
              description: "Financial transaction enters the streaming pipeline",
            },
            {
              step: "02",
              title: "Streaming Engine Processes",
              description: "Kafka distributes data to processing nodes instantly",
            },
            {
              step: "03",
              title: "AI Model Analyzes",
              description: "Machine learning evaluates behavior patterns",
            },
            {
              step: "04",
              title: "Fraud Detected Instantly",
              description: "Results returned in milliseconds with confidence score",
            },
          ].map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="text-6xl font-bold text-blue-600/20 mb-4">{item.step}</div>
              <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
              <p className="text-slate-400">{item.description}</p>
              {index < 3 && (
                <div className="hidden md:block absolute top-12 -right-3 w-6 h-0.5 bg-gradient-to-r from-blue-600 to-transparent" />
              )}
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="relative rounded-3xl border border-white/10 bg-gradient-to-br from-blue-600/20 to-purple-600/20 backdrop-blur-xl p-16 text-center overflow-hidden">
          <div className="relative z-10">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Ready to Secure Your Transactions?
            </h2>
            <p className="text-xl text-slate-300 mb-10 max-w-2xl mx-auto">
              Join leading financial institutions using AI-powered fraud detection
            </p>
            <Link to="/dashboard">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-10 py-5 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 font-semibold text-lg flex items-center gap-3 mx-auto shadow-2xl shadow-blue-500/50"
              >
                Get Started Now <ArrowRight className="w-6 h-6" />
              </motion.button>
            </Link>
          </div>
          <div className="absolute inset-0 bg-gradient-to-r from-blue-600/10 to-purple-600/10 blur-3xl" />
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 bg-slate-950/50 backdrop-blur-xl mt-20">
        <div className="max-w-7xl mx-auto px-6 py-12">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-400 flex items-center justify-center">
                <Shield className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="font-bold text-lg">FraudGuard AI</h1>
                <p className="text-xs text-slate-400">© 2026 All rights reserved</p>
              </div>
            </div>
            <p className="text-sm text-slate-400">
              Built with Kafka, Pathway, and TensorFlow
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}