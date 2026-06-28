import "./App.css";
import { Routes, Route, Link } from "react-router-dom";

import Register from "./Register";
import Login from "./Login";
import Dashboard from "./Dashboard";
import Profile from "./Profile";
import Users from "./Users";

function Home() {
  return (
    <div className="container mt-5 text-center">
      <div className="card shadow p-5">
        <h1 className="text-primary mb-3">
          🚀 Startup Co-Founder Match
        </h1>

        <p className="lead">
          Find the perfect co-founder and build your dream startup together.
        </p>

        <div className="mt-4">
          <Link to="/register">
            <button className="btn btn-success btn-lg me-3">
              Register
            </button>
          </Link>

          <Link to="/login">
            <button className="btn btn-primary btn-lg">
              Login
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/register" element={<Register />} />
      <Route path="/login" element={<Login />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/profile" element={<Profile />} />
      <Route path="/users" element={<Users />} />
    </Routes>
  );
}

export default App;