import statPlacements from "../assets/icons/stat-placements.png";
import statStudents from "../assets/icons/stat-students.png";
import statRecruiters from "../assets/icons/stat-recruiters.png";
import statCompanies from "../assets/icons/stat-companies.png";
import "./StatsCards.css";

const StatsCards = () => {
  const cards = [
    {
      label: "TOTAL PLACEMENTS",
      value: "4,120",
      note: "82% of Annual Goal",
      noteType: "up",
      noteGlyph: "▲",
      iconBg: "#eef0ff",
      icon: statCompanies,
    },
    {
      label: "ACTIVE STUDENTS",
      value: "12,482",
      note: "+12% vs last month",
      noteType: "neutral",
      noteGlyph: "◷",
      iconBg: "#f3e9ff",
      icon: statRecruiters,
    },
    {
      label: "VERIFIED RECRUITERS",
      value: "3,142",
      note: "14 pending review",
      noteType: "warn",
      noteGlyph: "⚠",
      iconBg: "#fff3e6",
      icon: statStudents,
    },
    {
      label: "PARTNER COMPANIES",
      value: "312",
      note: "Stable Growth",
      noteType: "muted",
      noteGlyph: "●",
      iconBg: "#eaf6ee",
      icon: statPlacements,
    },
  ];

  return (
    <div className="admindash-statsGrid">
      {cards.map((card) => (
        <div className="admindash-statCard" key={card.label}>
          <div className="admindash-statCardTop">
            <span className="admindash-statLabel">{card.label}</span>
            <span
              className="admindash-statIcon"
              style={{ backgroundColor: card.iconBg }}
            >
              <img src={card.icon} alt={card.label} />
            </span>
          </div>
          <div className="admindash-statValue">{card.value}</div>
          <div className={`admindash-statNote admindash-statNote--${card.noteType}`}>
            <span className="admindash-statNoteIcon">{card.noteGlyph}</span>
            {card.note}
          </div>
        </div>
      ))}
    </div>
  );
};

export default StatsCards;
