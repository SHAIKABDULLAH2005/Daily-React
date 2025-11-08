import React from "react";

const ColorPicker=({themeColor,setThemeColor})=>{
    return(
        <div style={{marginBottom:"15px"}}>
            <label>Theme Color:</label>
            <input type="color" value={themeColor} onChange={(e)=>setThemeColor(e.target.value)}/>
        </div>
    );
}
export default ColorPicker;