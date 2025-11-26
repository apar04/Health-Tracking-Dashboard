import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";

import Footer from "./components/Footer";
import Dashboard from "./pages/Dashboard";
import HealthStats from "./pages/HealthStats";
import WaterTracker from "./pages/WaterTracker";
import SleepTracker from "./pages/SleepTracker";
import HeartRate from "./pages/HeartRate";
import CalorieTracker from "./pages/CalorieTracker";
import WeightTracker from "./pages/WeightTracker";
import ExerciseTracker from "./pages/ExerciseTracker";
import Reminders from "./pages/Reminders";
import Profile from "./pages/Profile";
import Login from "./pages/Login";
import Signup from "./pages/Signup";

function App() {
  return (
    <BrowserRouter>
      <Navbar />
    

      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/health-stats" element={<HealthStats />} />
        <Route path="/water" element={<WaterTracker />} />
        <Route path="/sleep" element={<SleepTracker />} />
        <Route path="/heart-rate" element={<HeartRate />} />
        <Route path="/calories" element={<CalorieTracker />} />
        <Route path="/weight" element={<WeightTracker />} />
        <Route path="/exercise" element={<ExerciseTracker />} />
        <Route path="/reminders" element={<Reminders />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
      </Routes>
      <Footer/>
    </BrowserRouter>
  );
}

export default App;
