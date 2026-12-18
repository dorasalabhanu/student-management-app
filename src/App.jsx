import { useEffect, useState } from "react";

const API_URL = import.meta.env.VITE_API_URL;

function App() {
  const [students, setStudents] = useState([]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");

  const loadStudents = async () => {
    try {
      const res = await fetch(API_URL + "/students");
      setStudents(await res.json());
    } catch (e) {
      setError("Could not load students");
    }
  };

  useEffect(() => {
    loadStudents();
  }, []);

  const addStudent = async (e) => {
    e.preventDefault();
    setError("");
    const res = await fetch(API_URL + "/students", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email }),
    });
    if (!res.ok) {
      const data = await res.json();
      setError(data.message || "Failed to add student");
      return;
    }
    setName("");
    setEmail("");
    loadStudents();
  };

  const deleteStudent = async (id) => {
    await fetch(API_URL + "/students/" + id, { method: "DELETE" });
    loadStudents();
  };

  return (
    <div style={{ maxWidth: 500, margin: "40px auto", fontFamily: "sans-serif" }}>
      <h1>Student Management</h1>
      <form onSubmit={addStudent}>
        <input
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />{" "}
        <input
          placeholder="Email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />{" "}
        <button type="submit">Add</button>
      </form>
      {error && <p style={{ color: "red" }}>{error}</p>}
      <ul>
        {students.map((s) => (
          <li key={s._id}>
            {s.name} ({s.email}){" "}
            <button onClick={() => deleteStudent(s._id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
