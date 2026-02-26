import { motion } from "motion/react";
import { Search, FileText, Shield, AlertTriangle, Clock, Download } from "lucide-react";
import { useState } from "react";

const documents = [
  {
    id: "DOC-001",
    name: "Global Fraud Prevention Policy",
    category: "Policy",
    lastUpdated: "2026-02-20",
    size: "2.4 MB",
    status: "active",
    description: "Comprehensive fraud detection and prevention guidelines for financial transactions",
  },
  {
    id: "DOC-002",
    name: "OFAC Sanctions List",
    category: "Sanction List",
    lastUpdated: "2026-02-25",
    size: "8.7 MB",
    status: "active",
    description: "Office of Foreign Assets Control sanctions and blocked persons list",
  },
  {
    id: "DOC-003",
    name: "EU Sanctions Database",
    category: "Sanction List",
    lastUpdated: "2026-02-24",
    size: "5.3 MB",
    status: "active",
    description: "European Union consolidated list of persons, groups and entities",
  },
  {
    id: "DOC-004",
    name: "High-Risk Transaction Patterns",
    category: "Fraud Case",
    lastUpdated: "2026-02-22",
    size: "1.8 MB",
    status: "active",
    description: "Database of known fraudulent transaction patterns and signatures",
  },
  {
    id: "DOC-005",
    name: "Credit Card Fraud Cases 2025",
    category: "Fraud Case",
    lastUpdated: "2026-01-15",
    size: "12.4 MB",
    status: "archived",
    description: "Historical fraud cases and investigation results from 2025",
  },
  {
    id: "DOC-006",
    name: "Money Laundering Indicators",
    category: "Policy",
    lastUpdated: "2026-02-18",
    size: "3.2 MB",
    status: "active",
    description: "Red flags and indicators for potential money laundering activities",
  },
  {
    id: "DOC-007",
    name: "UN Security Council Sanctions",
    category: "Sanction List",
    lastUpdated: "2026-02-26",
    size: "4.1 MB",
    status: "active",
    description: "United Nations consolidated sanctions list",
  },
  {
    id: "DOC-008",
    name: "PEP Database",
    category: "Sanction List",
    lastUpdated: "2026-02-23",
    size: "6.8 MB",
    status: "active",
    description: "Politically Exposed Persons database for enhanced due diligence",
  },
  {
    id: "DOC-009",
    name: "AI Model Training Dataset",
    category: "Fraud Case",
    lastUpdated: "2026-02-10",
    size: "45.2 MB",
    status: "active",
    description: "Labeled dataset of fraud and legitimate transactions for model training",
  },
];

export function DocumentStore() {
  const [searchTerm, setSearchTerm] = useState("");
  const [filterCategory, setFilterCategory] = useState("all");

  const filteredDocuments = documents.filter((doc) => {
    const matchesSearch = doc.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      doc.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterCategory === "all" || doc.category === filterCategory;
    return matchesSearch && matchesFilter;
  });

  const categoryConfig = {
    "Policy": { bg: "bg-blue-500/10", border: "border-blue-500/30", text: "text-blue-400" },
    "Sanction List": { bg: "bg-red-500/10", border: "border-red-500/30", text: "text-red-400" },
    "Fraud Case": { bg: "bg-orange-500/10", border: "border-orange-500/30", text: "text-orange-400" },
  };

  const stats = [
    { label: "Total Documents", value: "847", icon: FileText, color: "blue" },
    { label: "Active Policies", value: "23", icon: Shield, color: "green" },
    { label: "Sanction Lists", value: "156", icon: AlertTriangle, color: "red" },
    { label: "Last Updated", value: "2h ago", icon: Clock, color: "purple" },
  ];

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">Document Store</h1>
          <p className="text-slate-400">Pathway-powered document management for fraud detection</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-medium transition-all">
          <Download className="w-4 h-4" />
          Upload Document
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`rounded-2xl bg-gradient-to-br from-${stat.color}-600/10 to-${stat.color}-600/5 border border-${stat.color}-500/30 p-6 backdrop-blur-sm`}
            >
              <div className="flex items-center justify-between mb-4">
                <div className={`w-12 h-12 rounded-xl bg-${stat.color}-600/20 flex items-center justify-center`}>
                  <Icon className={`w-6 h-6 text-${stat.color}-400`} />
                </div>
              </div>
              <h3 className="text-sm font-medium text-slate-400 mb-1">{stat.label}</h3>
              <p className="text-2xl font-bold text-white">{stat.value}</p>
            </motion.div>
          );
        })}
      </div>

      {/* Search and Filter */}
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
              placeholder="Search documents by name or description..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 rounded-lg bg-white/5 border border-white/10 text-white placeholder:text-slate-400 focus:outline-none focus:border-blue-500/50 transition-all"
            />
          </div>

          {/* Filter by Category */}
          <select
            value={filterCategory}
            onChange={(e) => setFilterCategory(e.target.value)}
            className="px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-white focus:outline-none focus:border-blue-500/50 transition-all"
          >
            <option value="all">All Categories</option>
            <option value="Policy">Policy</option>
            <option value="Sanction List">Sanction List</option>
            <option value="Fraud Case">Fraud Case</option>
          </select>
        </div>
      </motion.div>

      {/* Documents Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredDocuments.map((doc, index) => {
          const config = categoryConfig[doc.category as keyof typeof categoryConfig];
          
          return (
            <motion.div
              key={doc.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group rounded-2xl bg-slate-900/50 border border-white/10 p-6 backdrop-blur-sm hover:border-white/20 transition-all"
            >
              {/* Document Icon */}
              <div className="flex items-start justify-between mb-4">
                <div className={`w-14 h-14 rounded-xl ${config.bg} border ${config.border} flex items-center justify-center group-hover:scale-110 transition-transform`}>
                  <FileText className={`w-7 h-7 ${config.text}`} />
                </div>
                <div className={`px-2 py-1 rounded-lg ${config.bg} ${config.text} border ${config.border} text-xs font-medium`}>
                  {doc.category}
                </div>
              </div>

              {/* Document Info */}
              <h3 className="text-lg font-semibold text-white mb-2 line-clamp-2 group-hover:text-blue-400 transition-colors">
                {doc.name}
              </h3>
              <p className="text-sm text-slate-400 mb-4 line-clamp-2">
                {doc.description}
              </p>

              {/* Metadata */}
              <div className="space-y-2 mb-4 pt-4 border-t border-white/10">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-slate-400">Document ID:</span>
                  <span className="font-mono text-slate-300">{doc.id}</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-slate-400">Last Updated:</span>
                  <span className="text-slate-300">{doc.lastUpdated}</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-slate-400">File Size:</span>
                  <span className="text-slate-300">{doc.size}</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-slate-400">Status:</span>
                  <span className={`px-2 py-0.5 rounded text-xs font-medium ${
                    doc.status === "active" 
                      ? "bg-green-500/10 text-green-400 border border-green-500/30" 
                      : "bg-slate-500/10 text-slate-400 border border-slate-500/30"
                  }`}>
                    {doc.status}
                  </span>
                </div>
              </div>

              {/* Actions */}
              <div className="flex items-center gap-2">
                <button className="flex-1 px-4 py-2 rounded-lg bg-blue-600/20 hover:bg-blue-600/30 border border-blue-500/30 text-blue-400 text-sm font-medium transition-all">
                  View
                </button>
                <button className="px-4 py-2 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-slate-400 hover:text-white text-sm font-medium transition-all">
                  <Download className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Pathway Info */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.6 }}
        className="rounded-2xl bg-gradient-to-br from-blue-600/10 to-purple-600/10 border border-blue-500/30 p-8 backdrop-blur-sm"
      >
        <div className="flex items-start gap-6">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-600/20 to-purple-600/20 flex items-center justify-center flex-shrink-0">
            <FileText className="w-8 h-8 text-blue-400" />
          </div>
          <div>
            <h3 className="text-xl font-semibold text-white mb-2">Pathway Document Store</h3>
            <p className="text-slate-300 leading-relaxed mb-4">
              The Pathway document store enables real-time document indexing and retrieval for fraud detection. 
              All documents are automatically synchronized and made available to the AI model for enhanced decision-making. 
              Policy updates and sanction list changes are reflected instantly in the fraud detection pipeline.
            </p>
            <div className="flex items-center gap-6">
              <div>
                <p className="text-sm text-slate-400">Sync Status</p>
                <div className="flex items-center gap-2 mt-1">
                  <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                  <span className="text-sm font-medium text-green-400">Live & Synchronized</span>
                </div>
              </div>
              <div>
                <p className="text-sm text-slate-400">Last Sync</p>
                <p className="text-sm font-medium text-white mt-1">2 minutes ago</p>
              </div>
              <div>
                <p className="text-sm text-slate-400">Storage Used</p>
                <p className="text-sm font-medium text-white mt-1">124.8 MB / 1 GB</p>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
