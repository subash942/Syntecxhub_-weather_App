import { useState } from 'react'
import InfoBox from './InfoBox'
import SearchBox from './SearchBox'

export default function Weather() {
    const [weatherInfo, setWeatherInfo] = useState({
         city:"Delhi",
        feelslike: 24.84,
        temp:25.05,
        temMin:25.05,
        temMax:24.05,
        humidity:47,
        weather:"haze",
    });

    let updateInfo = (result) => {
        setWeatherInfo(result);
    }
    return(
        <div style={{textAlign:"center"}}>
            <h2>Weather App by SS</h2>
           <SearchBox updateInfo={updateInfo}/>
           <InfoBox info={weatherInfo}/>
        </div>
    );
}