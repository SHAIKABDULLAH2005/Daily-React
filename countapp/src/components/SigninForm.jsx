import { useState } from "react";

const SigninForm = () => {
    const [email, setEmail] = useState("");
    console.log(email)
    const [password, setPassword] = useState("");
    console.log(password)
    const [name, setName] = useState("");
    console.log(name)

    const handleSubmit = (event) => {
        event.preventDefault()
        console.log(event,"event")
        alert(`${email}`, `${password}`, `${name}`)
    }
    return (
        <form onSubmit={handleSubmit}>
            <h2>Login</h2>
            <input type="email" placeholder="Enter Email" value={email} onChange={(e) => setEmail(e.target.value)}
            />
            <input type="password" placeholder="Enter Password" value={password} onChange={(e) => setPassword(e.target.value)}
            />
            <input type="text" placeholder="Enter Name" value={name} onChange={(e) => setName(e.target.value)}
            />
            <button type="submit">Login</button>
        </form>
    );
};
export default SigninForm;