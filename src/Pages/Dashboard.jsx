import { Link } from "react-router-dom";
import "./Dashboard.css";

function Dashboard() {
  const stats = [
    {
      icon: "👥",
      number: "150+",
      title: "Registered Donors",
    },
    {
      icon: "🩸",
      number: "158",
      title: "Blood Units",
    },
    {
      icon: "🏥",
      number: "25+",
      title: "Hospitals",
    },
    {
      icon: "❤️",
      number: "500+",
      title: "Lives Saved",
    },
  ];

  const bloodGroups = [
    { group: "A+", units: 25, status: "Available" },
    { group: "A-", units: 12, status: "Available" },
    { group: "B+", units: 30, status: "Available" },
    { group: "B-", units: 10, status: "Available" },
    { group: "AB+", units: 15, status: "Available" },
    { group: "AB-", units: 8, status: "Available" },
    { group: "O+", units: 40, status: "Available" },
    { group: "O-", units: 18, status: "Available" },
  ];

  return (
    <div className="dashboard-page">

      {/* HERO SECTION */}
      <section className="dashboard-hero">
        <div className="hero-overlay">
          <div className="hero-content">

            <div className="hero-blood-icon">🩸</div>

            <h1>Save Lives, Donate Blood</h1>

            <p>
              Every blood donation can save lives.
              <br />
              Be someone's reason to smile today.
            </p>

            <div className="hero-buttons">

              <Link to="/donate" className="donate-button">
                🩸 Donate Blood
              </Link>

              <Link to="/find-blood" className="find-button">
                🔍 Find Blood
              </Link>

            </div>

          </div>
        </div>
      </section>

      {/* STATISTICS */}
      <section className="statistics-section">

        <div className="statistics-container">

          {stats.map((item, index) => (
            <div className="stat-card" key={index}>

              <div className="stat-icon">
                {item.icon}
              </div>

              <div className="stat-number">
                {item.number}
              </div>

              <div className="stat-title">
                {item.title}
              </div>

            </div>
          ))}

        </div>

      </section>

      {/* BLOOD GROUP SECTION */}
      <section className="blood-section">

        <div className="section-heading">

          <h2>Available Blood Groups</h2>

          <p>
            Check the currently available blood units
          </p>

        </div>

        <div className="blood-grid">

          {bloodGroups.map((blood) => (
            <div className="blood-card" key={blood.group}>

              <div className="blood-drop">
                🩸
              </div>

              <h3>{blood.group}</h3>

              <p className="blood-units">
                {blood.units} Units
              </p>

              <span className="available-badge">
                ● {blood.status}
              </span>

            </div>
          ))}

        </div>

      </section>

      {/* EMERGENCY SECTION */}
      <section className="emergency-section">

        <div className="emergency-content">

          <div className="emergency-icon">
            🚨
          </div>

          <div>
            <h2>Need Blood Urgently?</h2>

            <p>
              Submit a blood request and find the required
              blood group quickly.
            </p>
          </div>

        </div>

        <Link
          to="/request-blood"
          className="request-button"
        >
          Request Blood
        </Link>

      </section>

      {/* HOW IT WORKS */}
      <section className="how-section">

        <div className="section-heading">

          <h2>How It Works</h2>

          <p>
            Simple steps to save a life
          </p>

        </div>

        <div className="steps-container">

          <div className="step-card">
            <div className="step-number">1</div>
            <div className="step-icon">📝</div>
            <h3>Register</h3>
            <p>
              Register yourself as a blood donor.
            </p>
          </div>

          <div className="step-card">
            <div className="step-number">2</div>
            <div className="step-icon">🩸</div>
            <h3>Donate</h3>
            <p>
              Donate blood and help someone in need.
            </p>
          </div>

          <div className="step-card">
            <div className="step-number">3</div>
            <div className="step-icon">❤️</div>
            <h3>Save Lives</h3>
            <p>
              Your donation can help save lives.
            </p>
          </div>

        </div>

      </section>

      {/* FOOTER CTA */}
      <section className="dashboard-footer-cta">

        <h2>Be a Hero. Donate Blood.</h2>

        <p>
          One donation can make a difference.
        </p>

        <Link to="/donate">
          Become a Donor
        </Link>

      </section>

    </div>
  );
}

export default Dashboard;