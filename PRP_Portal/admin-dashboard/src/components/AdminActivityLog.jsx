import activityUser from "../assets/icons/activity-user.png";
import activityFile from "../assets/icons/activity-file.png";
import activityShieldCheck from "../assets/icons/activity-shield-check.png";
import activityShield from "../assets/icons/activity-shield.png";
import activityAlert from "../assets/icons/activity-alert.png";
import "./AdminActivityLog.css";

const AdminActivityLog = () => {
  const activities = [
    {
      title: "New User Registration",
      meta: "Alex Morgan • 2 mins ago",
      icon: activityUser,
      bg: "#e8f7ee",
    },
    {
      title: "Company Document Uploaded",
      meta: "Nexus Dynamics • 45 mins ago",
      icon: activityFile,
      bg: "#f3ecff",
    },
    {
      title: "Recruiter Verified",
      meta: "Global Tech Sol. • 3 hrs ago",
      icon: activityShieldCheck,
      bg: "#fff3e2",
    },
    {
      title: "Security Policy Updated",
      meta: "Applied globally • 5 hrs ago",
      icon: activityShield,
      bg: "#e8f0fe",
    },
    {
      title: "Failed Login Attempt",
      meta: "IP: 192.168.1.45 • 8 hrs ago",
      icon: activityAlert,
      bg: "#fdeaea",
    },
  ];

  return (
    <div className="admindash-activityCard">
      <h3 className="admindash-activityTitle">Admin Activity Log</h3>
      <ul className="admindash-activityList">
        {activities.map((activity) => (
          <li className="admindash-activityItem" key={activity.title}>
            <span
              className="admindash-activityIcon"
              style={{ backgroundColor: activity.bg }}
            >
              <img src={activity.icon} alt={activity.title} />
            </span>
            <div className="admindash-activityText">
              <span className="admindash-activityItemTitle">{activity.title}</span>
              <span className="admindash-activityMeta">{activity.meta}</span>
            </div>
          </li>
        ))}
      </ul>
      <button className="admindash-viewHistoryBtn">View Full History</button>
    </div>
  );
};

export default AdminActivityLog;
