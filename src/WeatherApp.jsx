import SearchBox from "./SearchBox"
import InfoBox from "./InfoBox"
import { useState } from "react"

export default function WeatherApp(){

    const [weatherInfo, setWeatherInfo] = useState({
        city:"Indore",
        feelsLike:34.04,
        humidity:26,
        temp:35.1,
        tempMax:35.1,
        tempMin:35.1,
        weather:"clear sky"
    });

    let updateInfo =(result) =>{
        setWeatherInfo(result);
    }
    return(
        <div style={{textAlign:"center"}}>
            <h2>Weather App</h2>
            <SearchBox updateInfo={updateInfo}/>
            <InfoBox info={weatherInfo}/>
        </div>
    )
}