import React, { useState } from "react";
const LoginStatus=()=>{
    const [isLoggedIn,setIsLoggedIn]=useState(false);
    return(
        <>
        {isLoggedIn ? <h3>Welcome back</h3> : <h3>Please logged in.</h3>}
        <button onClick={()=>setIsLoggedIn (!isLoggedIn)}>{isLoggedIn ? "Logout" :"Login"}
        </button>
        </>
    );
}
export default LoginStatus;