import "./UserManagementTable.css";

const UserManagementTable = () => {
  const rows = [
    {
      initials: "SK",
      name: "Sarah K. Jenkins",
      email: "sarah.j@globalhr.com",
      role: "RECRUITER",
      activity: 'Published "Senior AI Architect" role',
      timestamp: "2 mins ago",
    },
    {
      initials: "DL",
      name: "David Lee",
      email: "d.lee@candidate.me",
      role: "CANDIDATE",
      activity: "Submitted portfolio via AI matching",
      timestamp: "1 hour ago",
    },
  ];

  return (
    <div className="admindash-tableCard">
      <div className="admindash-tableHeader">
        <h3 className="admindash-tableTitle">User Management & Recent Activity</h3>
        <div className="admindash-tableActions">
          <button className="admindash-tableActionBtn">
            <span className="admindash-tableActionGlyph">☰</span>
            Filter
          </button>
          <button className="admindash-tableActionBtn">
            <span className="admindash-tableActionGlyph">⇅</span>
            Sort
          </button>
        </div>
      </div>

      <div className="admindash-tableScroll">
        <table className="admindash-table">
          <thead>
            <tr>
              <th>USER</th>
              <th>ROLE</th>
              <th>ACTIVITY</th>
              <th>TIMESTAMP</th>
              <th>ACTIONS</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.email}>
                <td>
                  <div className="admindash-userCell">
                    <span className="admindash-userAvatarInitials">
                      {row.initials}
                    </span>
                    <div className="admindash-userCellText">
                      <span className="admindash-userCellName">{row.name}</span>
                      <span className="admindash-userCellEmail">{row.email}</span>
                    </div>
                  </div>
                </td>
                <td>
                  <span
                    className={`admindash-roleBadge admindash-roleBadge--${row.role.toLowerCase()}`}
                  >
                    {row.role}
                  </span>
                </td>
                <td className="admindash-activityCell">{row.activity}</td>
                <td className="admindash-timestampCell">{row.timestamp}</td>
                <td>
                  <button className="admindash-actionsBtn" aria-label="Row actions">
                    ⋮
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default UserManagementTable;
