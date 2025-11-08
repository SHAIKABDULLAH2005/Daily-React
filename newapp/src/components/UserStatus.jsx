import React from "react";
const UserStatus=({user})=>{
    return(
        <div>
            {user.isLoggedIn ? (
                <h2>Welcome back,{user.name}!</h2>
            ): (
                <h2>Please login</h2>
            )}
        </div>

    );
 
}
export default UserStatus;