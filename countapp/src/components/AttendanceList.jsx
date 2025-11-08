import React, { useState } from "react";
function AttendanceList(){
    const students=["Abdullah","Harun","Ahamed","Lathif"];
    const[attendance,setAttendance]=useState({});
        const handleAttendance=(name,status)=>{
            setAttendance((prev)=>
            ({...prev,[name]:status}));
        };
        const presentCount=
        Object.values(attendance).filter(s=>
            s==="Present").length;
          Object.values(attendance).filter(s=>
            s==="Absent").length;
        return(
            <div style={{textAlign:"center",marginTop:"50px",fontFamily:"Arial"}}>
                <h2>Student Attendance</h2>
                {students.map((name)=>(
                    <div key={name}
                    style={{marginBottom:"15px"}}>
                    <span style={{fontSize:"18px",marginRight:"15px"}}>{name}
                    </span>

                    <button style={{backgroundColor:"green",
                        color:"white",
                        border:"none",
                        padding:"8px 15px",
                        marginRight:"10px",
                        borderRadius:"5px",
                        cursor:"pointer"
                        
                    }}onClick={handleAttendance(name,"Present")}>
                    Present</button>
                    <button style={{backgroundColor:"red",
                        color:"white",
                        border:"none",
                        padding:"8px 15px",
                        marginRight:"10px",
                        borderRadius:"5px",
                        cursor:"pointer" 
                        
                        }}onClick={handleAttendance(name,"Absent")}>Absent</button>
                    </div>


                ))}
                <h3>Total Present:{presentCount}</h3>
                <h3>Total Absent:{absentCount}</h3>
            </div>
        
        
        
    );
}
export default  AttendanceList;
