import Sidebar from "./Sidebar";

const Dashboard = ({ children }) => {
  return (
    <div className="row-center">
      <Sidebar />
      {children}
    </div>
  );
};

export default Dashboard;
