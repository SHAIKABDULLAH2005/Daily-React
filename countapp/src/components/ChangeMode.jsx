import { useState } from "react";

const ChangeMode =() => {
    const [mode, setMode] = useState("Theme");

    const handleClick = () => {
        setMode("Dark");
    };

    const handleClicked = () =>{
        setMode("Light")
    };


    return (
        <div style={{background:"white"}}>
              <p>{message}</p>
            <button onClick={handleClick}>Dark</button>
            <button onClick={handleClicked}>Light</button>
        </div>
    ); 

}
export default ChangeMode;