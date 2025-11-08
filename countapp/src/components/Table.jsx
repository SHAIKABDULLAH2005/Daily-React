import { useState } from "react";
 const Table=()=>{
 return(
    <table className="student-table" border={2} >
        <thead>
            <tr>
                <th>Roll No</th>
                <th>Name</th>
                <th>Grade</th>
            </tr>
        </thead>
        <tbody>
            <tr>
                <td>1</td>
                <td>2</td>
                <td>3</td>
            </tr>
            <tr>
                <td>Shaik</td>
                <td>Dhanush</td>
                <td>Dinesh</td>
            </tr>
            <tr>
                <td>A</td>
                <td>B</td>
                <td>A+</td>
            </tr>
        </tbody>
       
        
    </table>

 );
};


export default Table;