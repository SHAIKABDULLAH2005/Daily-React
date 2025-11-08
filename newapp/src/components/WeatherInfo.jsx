import React from "react";
const WeatherInfo=({weather})=>{
    return(
        <div>
            <h3>Current tempreture in {weather.city} is {weather.temp}°C</h3>
        </div>

    );
}
export default WeatherInfo;