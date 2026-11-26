import {
  Users,
  GraduationCap,
  BookOpen,
  TrendingUp
} from "lucide-react";

function Home() {
  return (
    <div>

      <h1>Dashboard</h1>

      <p className="subtitle">
        Welcome to Student Management System
      </p>

      <div className="stats-container">

        <div className="stat-card">
          <Users size={30} />
          <h3>Total Students</h3>
          <h2>250</h2>
        </div>

        <div className="stat-card">
          <GraduationCap size={30} />
          <h3>Graduates</h3>
          <h2>120</h2>
        </div>

        <div className="stat-card">
          <BookOpen size={30} />
          <h3>Departments</h3>
          <h2>8</h2>
        </div>

        <div className="stat-card">
          <TrendingUp size={30} />
          <h3>Attendance</h3>
          <h2>95%</h2>
        </div>

      </div>

      <div className="welcome-card">
        <h2>Student Management Dashboard</h2>
        <p>
          Manage student information, view student details,
          and organize academic records in one place.
        </p>
      </div>

    </div>
  );
}

export default Home;