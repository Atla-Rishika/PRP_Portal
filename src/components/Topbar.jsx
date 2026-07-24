import adminAvatar from "../assets/admin-avatar.jpg";
import topbarSearch from "../assets/icons/topbar-search.png";
import topbarBell from "../assets/icons/topbar-bell.png";
import topbarHelp from "../assets/icons/topbar-help.png";
import topbarSettings from "../assets/icons/topbar-settings.png";
import "./Topbar.css";

const Topbar = () => {
  return (
    <div className="admindash-topbar">
      <div className="admindash-searchWrap">
        <span className="admindash-searchIcon">
          <img src={topbarSearch} alt="Search" />
        </span>
        <input
          type="text"
          className="admindash-searchInput"
          placeholder="Search resources, users, or logs..."
        />
      </div>

      <div className="admindash-topbarRight">
        <button className="admindash-iconBtn" aria-label="Notifications">
          <img src={topbarBell} alt="Notifications" />
        </button>
        <button className="admindash-iconBtn" aria-label="Help">
          <img src={topbarHelp} alt="Help" />
        </button>
        <button className="admindash-iconBtn" aria-label="Settings">
          <img src={topbarSettings} alt="Settings" />
        </button>

        <div className="admindash-divider" />

        <div className="admindash-userInfo">
          <div className="admindash-userText">
            <span className="admindash-userName">Admin User</span>
            <span className="admindash-userRole">SUPER ADMIN</span>
          </div>
          <img
            src={adminAvatar}
            alt="Admin User avatar"
            className="admindash-userAvatar"
          />
        </div>
      </div>
    </div>
  );
};

export default Topbar;
