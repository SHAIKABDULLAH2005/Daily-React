import { useState } from "react";
import axios from "axios";

const CreateUser = () => {
  const [name, setName] = useState("");
  const [role, setRole] = useState("");
  const [mobile, setMobile] = useState("");
  const [message, setMessage] = useState("");
  const [createdUser, setCreatedUser] = useState(null); // 👈 to store created user

  const handleCreateUser = (event) => {
    event.preventDefault();

    const userData = {
      userName: name,
      userRole: role,
      userMobile: mobile,
    };

    axios
      .post("https://jsonplaceholder.typicode.com/users", userData)
      .then((response) => {
        console.log("User created:", response.data);
        setMessage("✅ User created successfully!");
        setCreatedUser(response.data); // 👈 save user data
        setName("");
        setRole("");
        setMobile("");
      })
      .catch((error) => {
        console.error("Error creating user:", error);
        setMessage("❌ Error creating user");
      });
  };

  return (
    <>
      <form onSubmit={handleCreateUser}>
        <label>
          Name:
          <input
            type="text"
            placeholder="Enter name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </label>
        <br />

        <label>
          Role:
          <input
            type="text"
            placeholder="Enter role"
            value={role}
            onChange={(e) => setRole(e.target.value)}
          />
        </label>
        <br />

        <label>
          Mobile:
          <input
            type="text"
            placeholder="Enter mobile number"
            value={mobile}
            onChange={(e) => setMobile(e.target.value)}
          />
        </label>
        <br />

        <button type="submit">Create User</button>
      </form>

      <h3>{message}</h3>

      {/* 👇 Show created user details */}
      {createdUser && (
        <div style={{ marginTop: "20px" }}>
          <h4>🎉 Created User Details:</h4>
          <p>
            <strong>Name:</strong> {createdUser.userName}
          </p>
          <p>
            <strong>Role:</strong> {createdUser.userRole}
          </p>
          <p>
            <strong>Mobile:</strong> {createdUser.userMobile}
          </p>
          <p>
            <strong>Generated ID:</strong> {createdUser.id}
          </p>
        </div>
      )}
    </>
  );
};

export default CreateUser;
