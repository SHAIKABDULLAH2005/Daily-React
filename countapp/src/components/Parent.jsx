import { useState } from "react";
const Child=({message})=> {
    return <h2>{message}</h2>;
}
const Parent=()=>{
    const message="React is fun!";
    return(
        <div style={{textAlign:"center" , margin:"50px", background:"white", color:"blue"}}>
            <h1>Hey Buddy...</h1>
            <Child message={message}/>
        </div>
    );
}
export default Parent;