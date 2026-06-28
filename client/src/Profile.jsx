import { useState } from "react";
import axios from "./api/axios";

function Profile() {
  const [profile, setProfile] = useState({
    email: "",
    fullName: "",
    skills: "",
    bio: "",
    role: "",
    experience: "",
    startupIdea: "",
  });

  const handleChange = (e) => {
    setProfile({
      ...profile,
      [e.target.name]: e.target.value,
    });
  };

  const handleSave = async () => {
    try {
      console.log("Sending request to:");
      console.log("http://localhost:5000/api/auth/profile");
      console.log(profile);

      const res = await axios.put("/auth/profile", profile);

      alert(res.data.message);
    } catch (err) {
      console.log("Full Error:", err);
      console.log("Status:", err.response?.status);
      console.log("Response:", err.response?.data);

      alert(
        err.response?.data?.message ||
        err.message ||
        "Profile Update Failed"
      );
    }
  };

  return (
    <div className="container">
      <h2>My Profile</h2>

      <input
        type="email"
        name="email"
        placeholder="Email"
        value={profile.email}
        onChange={handleChange}
      />
      <br /><br />

      <input
        type="text"
        name="fullName"
        placeholder="Full Name"
        value={profile.fullName}
        onChange={handleChange}
      />
      <br /><br />

      <input
        type="text"
        name="skills"
        placeholder="Skills (React,Node)"
        value={profile.skills}
        onChange={handleChange}
      />
      <br /><br />

      <textarea
        name="bio"
        placeholder="Bio"
        value={profile.bio}
        onChange={handleChange}
      />
      <br /><br />

      <input
        type="text"
        name="role"
        placeholder="Founder / Co-Founder"
        value={profile.role}
        onChange={handleChange}
      />
      <br /><br />

      <input
        type="text"
        name="experience"
        placeholder="Experience"
        value={profile.experience}
        onChange={handleChange}
      />
      <br /><br />

      <textarea
        name="startupIdea"
        placeholder="Startup Idea"
        value={profile.startupIdea}
        onChange={handleChange}
      />
      <br /><br />

      <button onClick={handleSave}>Save Profile</button>
    </div>
  );
}

export default Profile;