import React from "react";
const ColorsList=({colors})=>{
    return(
        <p>Primary colors are: {colors.join(",")}</p>

    );
}
export default ColorsList;