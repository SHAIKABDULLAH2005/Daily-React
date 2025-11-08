import { useState } from "react";

const SimpleForm=()=>{
  const[name,setName]=useState("");
  const[submittedName,setSubmittedName]=useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmittedName(name);
    };

  return (
    <div>
        <form onSubmit={handleSubmit}>
         <input type="text" placeholder="Enter your name" value={name} onChange={(e)=>
            setName(e.target.value)}/>
          <button type="submit">submit</button>
        </form>
      
      {submittedName && <h2>Hello,{submittedName}!</h2>}
    </div>
  );
}

export default SimpleForm;
