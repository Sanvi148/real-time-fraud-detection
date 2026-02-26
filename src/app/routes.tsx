import { createBrowserRouter } from "react-router";
import { LoginPage } from "./pages/LoginPage";
import { LandingPage } from "./pages/LandingPage";
import { Dashboard } from "./pages/Dashboard";
import { LiveMonitoring } from "./pages/LiveMonitoring";
import { TransactionAnalysis } from "./pages/TransactionAnalysis";
import { FraudInvestigation } from "./pages/FraudInvestigation";
import { DocumentStore } from "./pages/DocumentStore";
import { AIModel } from "./pages/AIModel";
import { Layout } from "./components/Layout";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <LoginPage />,
  },
  {
    path: "/landing",
    element: <LandingPage />,
  },
  {
    element: <Layout />,
    children: [
      {
        path: "/dashboard",
        element: <Dashboard />,
      },
      {
        path: "/monitoring",
        element: <LiveMonitoring />,
      },
      {
        path: "/transactions",
        element: <TransactionAnalysis />,
      },
      {
        path: "/investigation/:id",
        element: <FraudInvestigation />,
      },
      {
        path: "/documents",
        element: <DocumentStore />,
      },
      {
        path: "/ai-model",
        element: <AIModel />,
      },
    ],
  },
]);