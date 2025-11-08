import React, {useState} from "react";
const Toggle=()=>{
    const[text, setText]= useState("Hello");
    return(
        <div>
        <h2>{text}</h2>
        <button onClick={()=>setText(text==="Hello" ? "Goodbye" :"Hello")}>Toggle</button>
        </div>
    );
}
export default Toggle;