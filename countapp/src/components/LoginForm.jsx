import { useState } from "react";

const LoginForm=()=>{
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("a");
  const [isLogin, setIsLogin] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email === "admin@gmail.com" && password === "1234") {
      setIsLogin(true);
    } else {
      alert("Invalid Credentials");
    }
  };

  return (
    <div>
      {isLogin ? (
        <h2>Welcome Back!</h2>
      ) : (
        <form onSubmit={handleSubmit}>
          <label>Email: </label>
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
          <br />
          <label>Password: </label>
          <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
          <br />
          <button type="submit">Login</button>
        </form>
      )}
    </div>
  );
}

export default LoginForm;
