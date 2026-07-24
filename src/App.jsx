import Sidebar from "./components/Sidebar";
import Topbar from "./components/Topbar";
import StatsCards from "./components/StatsCards";
import PlacementPerformance from "./components/PlacementPerformance";
import AdminActivityLog from "./components/AdminActivityLog";
import UserManagementTable from "./components/UserManagementTable";
import "./App.css";

const App = () => {
  return (
    <div className="admindash-app">
      <Sidebar />
      <div className="admindash-mainWrapper">
        <Topbar />
        <div className="admindash-content">
          <StatsCards />
          <div className="admindash-middleRow">
            <PlacementPerformance />
            <AdminActivityLog />
          </div>
          <UserManagementTable />
        </div>
      </div>
    </div>
  );
};

export default App;
