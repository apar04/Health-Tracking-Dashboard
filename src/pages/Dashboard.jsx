import HealthCard from "../components/HealthCard";

const Dashboard = () => {
  return (
    <div className="page">
      <h1>Dashboard Overview</h1>

      <div className="grid">
        <HealthCard title="Water Intake" value="1.5 L / 3 L" icon="💧" />
        <HealthCard title="Sleep" value="6 hrs / 8 hrs" icon="😴" />
        <HealthCard title="Calories Burned" value="450 kcal" icon="🔥" />
        <HealthCard title="Heart Rate" value="82 bpm" icon="❤️" />
        <HealthCard title="Weight" value="70 kg" icon="⚖️" />
        <HealthCard title="Steps" value="5,200" icon="🚶" />
      </div>
    </div>
  );
};

export default Dashboard;
