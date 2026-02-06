import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const API_URL = "http://localhost:5000/api/Users";

  const loadUsers = async () => {
    try {
      const res = await fetch(API_URL);
      const data = await res.json();
      setUsers(data);
    } catch (err) {
      setError("Failed to load users");
    }
  };

  const saveUser = async () => {
    if (!name || !email) {
      setError("Name and Email are required");
      return;
    }
    setLoading(true);
    try {
      const res = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email }),
      });
      if (!res.ok) {
        const msg = await res.json();
        setError(msg.message || "Error saving user");
      } else {
        setName("");
        setEmail("");
        setError("");
        loadUsers();
      }
    } catch (err) {
      setError("Server error");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadUsers();
  }, []);

  return (
    <div className="container">
      <h1>Simple MVC MERN App</h1>

      <div className="card">
        {error && <p className="error">{error}</p>}
        <input
          type="text"
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <button onClick={saveUser}>{loading ? "Saving..." : "Save"}</button>
      </div>

      <h2>All Users</h2>
      <div className="card">
        {users.length === 0 && <p>No users found</p>}
        {users.map((u) => (
          <div key={u._id} className="user-item">
            <span>{u.name}</span>
            <span>{u.email}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
