import "./HealthCard.css";

const HealthCard = ({ title, value, icon, color }) => {
  return (
    <div className="health-card shadow-sm" style={{ borderLeft: `6px solid ${color}` }}>
      <div className="health-card-icon" style={{ backgroundColor: `${color}22` }}>
        <span>{icon}</span>
      </div>

      <div className="health-card-content">
        <h4 className="health-card-title">{title}</h4>
        <p className="health-card-value">{value}</p>
      </div>
    </div>
  );
};

export default HealthCard;
