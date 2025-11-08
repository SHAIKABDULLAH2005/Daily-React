import { useEffect, useState } from "react";
const StudentList=()=>{
    const students=["Shaik","Selva","Haarish","Dhanush"];
    const[studentstatus, setStudentstatus]=useState("Studying");
    useEffect(()=>{
        console.log('StudentList rendering,changing status')
    },[])
    //   const handleClick = () => {
    //     setStudentstatus("Completed");
    // };
    return(
        <div>
            <ul>
             {students.map((student,index)=>(
                        <li key={index}>{student}
                        </li>
                   )) }   
            </ul>
            <button onClick={()=>setStudentstatus("Completed")}>StudentStatus</button>
            <p>{studentstatus}</p>
        </div> 
    )
} 
export default StudentList;