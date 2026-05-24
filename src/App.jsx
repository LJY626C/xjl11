import Sidebar from "./components/Sidebar";
import OverviewPage from "./pages/OverviewPage";
import AssetDetailPage from "./pages/AssetDetailPage";
import TransactionsPage from "./pages/TransactionsPage";
import AnalyticsPage from "./pages/AnalyticsPage";
import ExchangePage from "./pages/ExchangePage";
import { useStore } from "./store";

export default function App() {
  const { activePage } = useStore();

  const renderPage = () => {
    switch (activePage) {
      case "overview":
        return <OverviewPage />;
      case "asset":
        return <AssetDetailPage />;
      case "transactions":
        return <TransactionsPage />;
      case "analytics":
        return <AnalyticsPage />;
      case "exchange":
        return <ExchangePage />;
      default:
        return <OverviewPage />;
    }
  };

  return (
    <div className="flex min-h-screen bg-[#FDF8F3]">
      <Sidebar />
      <div className="flex-1 ml-64 p-10">
        {renderPage()}
      </div>
    </div>
  );
}
