import { useState } from "react";

const Login = ()=>{
    const [isLogin, setIsLogin]=useState(false);
    return(
        <>
        {isLogin ? "welcome" : "your failed to login"}
        </>
    )
}
export default Login;