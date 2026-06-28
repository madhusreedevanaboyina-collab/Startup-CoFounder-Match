import { useEffect, useState } from "react";
import axios from "./api/axios";

function Users() {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");

  const loggedInUser = JSON.parse(localStorage.getItem("user"));

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      const res = await axios.get("/auth/users");
      setUsers(res.data);
    } catch (err) {
      alert("Failed to load users");
    }
  };

  const sendRequest = async (receiverId) => {
    try {
      const res = await axios.post("/connection/send", {
        sender: loggedInUser._id,
        receiver: receiverId,
      });

      alert(res.data.message);
    } catch (err) {
      alert(
        err.response?.data?.message ||
        "Failed to send request"
      );
    }
  };

  const filteredUsers = users.filter((user) =>
    user.skills.join(", ").toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="container mt-4">
      <h2 className="text-center mb-4">👥 All Startup Members</h2>

      <input
        type="text"
        className="form-control mb-4"
        placeholder="🔍 Search by skills..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {filteredUsers.length === 0 ? (
        <p className="text-center">No users found.</p>
      ) : (
        filteredUsers
          .filter((user) => user._id !== loggedInUser._id)
          .map((user) => (
            <div key={user._id} className="card shadow mb-3 p-3">
              <h4>{user.fullName}</h4>

              <p><strong>Email:</strong> {user.email}</p>
              <p><strong>Skills:</strong> {user.skills.join(", ")}</p>
              <p><strong>Role:</strong> {user.role}</p>
              <p><strong>Experience:</strong> {user.experience}</p>
              <p><strong>Startup Idea:</strong> {user.startupIdea}</p>
              <p><strong>Bio:</strong> {user.bio}</p>

              <button
                className="btn btn-primary"
                onClick={() => sendRequest(user._id)}
              >
                Connect
              </button>
            </div>
          ))
      )}
    </div>
  );
}

export default Users;