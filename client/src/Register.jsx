import { useState } from "react";
import { Link } from "react-router-dom";
import axios from "./api/axios";

function Register() {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
    skills: "",
    bio: "",
    role: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleRegister = async () => {
    try {
      const res = await axios.post("/auth/register", formData);

      alert(res.data.message);

      setFormData({
        fullName: "",
        email: "",
        password: "",
        skills: "",
        bio: "",
        role: "",
      });
    } catch (err) {
      alert(
        err.response?.data?.message ||
        err.message ||
        "Registration Failed"
      );
    }
  };

  return (
    <div className="container mt-5">
      <div
        className="card shadow p-4 mx-auto"
        style={{ maxWidth: "500px" }}
      >
        <h2 className="text-center text-success mb-4">
          📝 Register
        </h2>

        <input
          className="form-control mb-3"
          type="text"
          name="fullName"
          placeholder="Full Name"
          value={formData.fullName}
          onChange={handleChange}
        />

        <input
          className="form-control mb-3"
          type="email"
          name="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
        />

        <input
          className="form-control mb-3"
          type="password"
          name="password"
          placeholder="Password"
          value={formData.password}
          onChange={handleChange}
        />

        <input
          className="form-control mb-3"
          type="text"
          name="skills"
          placeholder="Skills (React, Node, Java...)"
          value={formData.skills}
          onChange={handleChange}
        />

        <textarea
          className="form-control mb-3"
          name="bio"
          placeholder="Tell us about yourself"
          value={formData.bio}
          onChange={handleChange}
        />

        <select
          className="form-select mb-3"
          name="role"
          value={formData.role}
          onChange={handleChange}
        >
          <option value="">Select Role</option>
          <option value="Founder">Founder</option>
          <option value="Co-Founder">Co-Founder</option>
        </select>

        <button
          className="btn btn-success w-100"
          onClick={handleRegister}
        >
          Register
        </button>

        <div className="text-center mt-3">
          <Link to="/">⬅ Back to Home</Link>
        </div>
      </div>
    </div>
  );
}

export default Register;