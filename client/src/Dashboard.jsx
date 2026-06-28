import { Link, useNavigate } from "react-router-dom";

function Dashboard() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    alert("Logged out successfully");
    navigate("/");
  };

  return (
    <div className="container">
      <h1>🚀 Startup Co-Founder Match</h1>

      <h2>Dashboard</h2>

      <p>Welcome! You have successfully logged in.</p>

      <br />

      <Link to="/profile">
        <button>👤 My Profile</button>
      </Link>

      <br />
      <br />

      <Link to="/users">
        <button>👥 View Users</button>
      </Link>

      <br />
      <br />

      <button
        onClick={handleLogout}
        style={{
          backgroundColor: "red",
          color: "white",
          padding: "10px 20px",
          border: "none",
          borderRadius: "5px",
          cursor: "pointer",
        }}
      >
        🚪 Logout
      </button>
    </div>
  );
}

export default Dashboard;