import MainLayout from "./components/Layout/MainLayout";
import ClientSummaryPanel from "./components/ClientSummary/ClientSummaryPanel";
import DealDetailsPanel from "./components/DealDetails/DealDetailsPanel";

const App = () => {
  return (
    <MainLayout>
      <ClientSummaryPanel />
      <DealDetailsPanel />
    </MainLayout>
  );
};

export default App;
