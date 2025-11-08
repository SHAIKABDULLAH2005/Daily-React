import { useState } from "react"
import axios from "axios";

const CreateUser =()=>{
    const [isSucess,setIsSucess]=useState(null)
    const handleCreateUser=()=>{
        const userData={
            name:"Shaik",
            role:"React Developer"
        }
        axios
        .post("https://jsonplaceholder.typicode.com/users", userData)
        .then((response)=>{
            console.log("user Created",response)
            //response.data.msg
            setIsSucess(true)
        })
        .catch((error)=>{
            console.log("Error creating user:",error)
            setIsSucess(false)
        })
    }
    return(
        <>
        {/* form */}

        <button onClick={handleCreateUser}>Create User</button>
        {isSucess !== null && (
            <h1>
                {isSucess ? "user created sucessfully":"Error Creating user"}
            </h1>
        )}
        </>
    )
}
export default CreateUser;