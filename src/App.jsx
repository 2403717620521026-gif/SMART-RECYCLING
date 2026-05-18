import { useState } from "react";
import "./App.css";

function App() {
  const [darkMode, setDarkMode] = useState(false);

  const stats = [
    { title: "Total Recycled", value: "12,450 KG" },
    { title: "Reward Points", value: "8,920" },
    { title: "Active Users", value: "1,245" },
    { title: "CO₂ Saved", value: "18 Tons" },
  ];

  const leaderboard = [
    { name: "Mithun", points: 2500 },
    { name: "Rahul", points: 2100 },
    { name: "Anjali", points: 1900 },
    { name: "Kavi", points: 1600 },
  ];

  const submissions = [
    {
      type: "Plastic",
      weight: "5 KG",
      location: "Coimbatore",
      status: "Approved",
    },
    {
      type: "Paper",
      weight: "2 KG",
      location: "Chennai",
      status: "Pending",
    },
    {
      type: "E-Waste",
      weight: "1 KG",
      location: "Madurai",
      status: "Approved",
    },
  ];

  return (
    <div className={darkMode ? "app dark" : "app"}>
      {/* Navbar */}
      <nav className="navbar">
        <h1>🌱 EcoReward</h1>

        <div className="nav-links">
          <a href="#">Dashboard</a>
          <a href="#">Leaderboard</a>
          <a href="#">Rewards</a>
          <a href="#">Profile</a>

          <button
            className="theme-btn"
            onClick={() => setDarkMode(!darkMode)}
          >
            {darkMode ? "☀ Light" : "🌙 Dark"}
          </button>
        </div>
      </nav>

      {/* Hero */}
      <section className="hero">
        <div className="hero-left">
          <h2>Smart Recycling Reward System</h2>

          <p>
            Track recycling activities, earn eco reward points, compete in
            leaderboards, and contribute to a sustainable future.
          </p>

          <div className="hero-buttons">
            <button className="primary-btn">
              Upload Recycling Proof
            </button>

            <button className="secondary-btn">
              Explore Rewards
            </button>
          </div>
        </div>

        <div className="hero-right">
          <img
            src="https://cdn-icons-png.flaticon.com/512/2907/2907762.png"
            alt="recycling"
          />
        </div>
      </section>

      {/* Stats */}
      <section className="stats-section">
        {stats.map((item, index) => (
          <div className="stat-card" key={index}>
            <h3>{item.value}</h3>
            <p>{item.title}</p>
          </div>
        ))}
      </section>

      {/* Main Content */}
      <section className="main-grid">

        {/* Recent Submissions */}
        <div className="card">
          <h2>♻ Recent Recycling Submissions</h2>

          <table>
            <thead>
              <tr>
                <th>Type</th>
                <th>Weight</th>
                <th>Location</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              {submissions.map((item, index) => (
                <tr key={index}>
                  <td>{item.type}</td>
                  <td>{item.weight}</td>
                  <td>{item.location}</td>
                  <td>
                    <span
                      className={
                        item.status === "Approved"
                          ? "status approved"
                          : "status pending"
                      }
                    >
                      {item.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Leaderboard */}
        <div className="card">
          <h2>🏆 Top Recyclers</h2>

          <div className="leaderboard">
            {leaderboard.map((user, index) => (
              <div className="leaderboard-item" key={index}>
                <span>
                  #{index + 1} {user.name}
                </span>

                <span>{user.points} pts</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="features">
        <h2>Platform Features</h2>

        <div className="feature-grid">

          <div className="feature-card">
            <h3>📸 Proof Upload</h3>
            <p>Upload recycling images with Cloudinary integration.</p>
          </div>

          <div className="feature-card">
            <h3>🎁 Reward Redemption</h3>
            <p>Redeem points for coupons, badges, and eco rewards.</p>
          </div>

          <div className="feature-card">
            <h3>📊 Analytics Dashboard</h3>
            <p>Track sustainability impact and recycling statistics.</p>
          </div>

          <div className="feature-card">
            <h3>🔔 Notifications</h3>
            <p>Receive updates about approvals and eco challenges.</p>
          </div>

        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <p>
          © 2026 EcoReward | Smart Recycling Reward Platform
        </p>
      </footer>
    </div>
  );
}

export default App;