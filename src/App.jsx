import { useState } from "react";

function App() {
  const [token, setToken] = useState("");
  const [admins, setAdmins] = useState([]);
  const [email, setEmail] = useState(""); // add email input
  const [password, setPassword] = useState(""); // add password input

  const login = async () => {
    try {
      const res = await fetch("http://localhost:5050/user/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }), // send credentials
      });

      if (!res.ok) {
        throw new Error("Login failed");
      }

      const data = await res.json();
      setToken(data.token);
      alert("Login successful!");
    } catch (err) {
      console.error(err);
      alert("Login error: " + err.message);
    }
  };

  const getAdmins = async () => {
    try {
      const res = await fetch("http://localhost:5050/user/admins", {
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (!res.ok) {
        throw new Error("Failed to fetch admins");
      }

      const data = await res.json();
      setAdmins(data.admins);
    } catch (err) {
      console.error(err);
      alert("Error: " + err.message);
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>JWT Auth Example</h1>

      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        style={{ display: "block", marginBottom: "10px" }}
      />
      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        style={{ display: "block", marginBottom: "10px" }}
      />

      <button onClick={login}>Login</button>
      <button onClick={getAdmins} disabled={!token} style={{ marginLeft: "10px" }}>
        Get Admins
      </button>

      <ul>
        {admins.map((admin) => (
          <li key={admin.id}>{admin.name}</li>
        ))}
      </ul>
    </div>
  );
}

export default App;
