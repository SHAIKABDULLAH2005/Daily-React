import { useState } from "react";

const Message =() => {
    const [message, setMessage] = useState("Welcome !");

    const handleClick = () => {
        setMessage("Thank you for Visiting");
    };

    return (
        <div>
            <button onClick={handleClick}>Click Me</button>
            <p>{message}</p>
        </div>
    ); 

}
export default Message;