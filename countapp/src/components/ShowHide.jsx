import { useState } from "react";

const ShowHide =() => {
    const [message, setMessage] = useState("");

    const handleClick = () => {
        setMessage("Hi buddy...");
    };

    const handleClicked = () =>{
        setMessage("")
    };


    return (
        <div>
              <p>{message}</p>
            <button onClick={handleClick}>Show</button>
            <button onClick={handleClicked}>Hide</button>
        </div>
    ); 

}
export default ShowHide;