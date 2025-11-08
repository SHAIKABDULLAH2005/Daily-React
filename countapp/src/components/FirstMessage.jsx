import { useState } from "react";

const FirstMessage =() => {
    const [message, setMessage] = useState("");

    const handleClick = () => {
        setMessage("Button was Clicked");
    };

    const handleInputChange = (event) => {
        setMessage('You typed:' + event.target.value);
    };

    return (
        <div>
            <button onClick={handleClick}>Click Me</button>
            <input type="text" onChange={handleInputChange} placeholder="Type Something..." />
            <p>{message}</p>
        </div>
    ); 

}
export default FirstMessage;