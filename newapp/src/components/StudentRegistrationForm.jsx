import { useState } from "react";

function StudentRegistrationForm() {
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [dob, setDob] = useState("");
  const [registered, setRegistered] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (name && age) setRegistered(true);
  };

  return (
    <div className="form-container">
      <h2>Student Registration Form</h2>
      <form onSubmit={handleSubmit}>
        <label className="form-label">Name:</label>
        <input
          type="text"
          className="form-input"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />

        <label className="form-label">Age:</label>
        <input
          type="number"
          className="form-input"
          value={age}
          onChange={(e) => setAge(e.target.value)}
          required
        />

        <label className="form-label">Email:</label>
        <input
          type="email"
          className="form-input"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <label className="form-label">Password:</label>
        <input
          type="password"
          className="form-input"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <label className="form-label">Date of Birth:</label>
        <input
          type="date"
          className="form-input"
          value={dob}
          onChange={(e) => setDob(e.target.value)}
          required
        />

        <button type="submit" className="form-button">Register</button>
      </form>

      {registered && (
        <p className="result">
          Student Registered: {name} - {age} years old
        </p>
      )}
    </div>
  );
}

export default StudentRegistrationForm;
