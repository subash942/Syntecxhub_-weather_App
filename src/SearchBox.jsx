import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import "./SearchBox.css";
import { useState } from 'react';

export default function SearchBox({updateInfo}) {
let [city, setCity] = useState("");
let [error, setError] = useState(false);
const API_URL = "https://api.openweathermap.org/data/2.5/weather";
const API_KEY = "d2af9bf8afcae7726655afdcf1fb2cb3"

let getWeatherInfo = async () => {
  try {
  let response =  await fetch(
    `${API_URL}?q=${city}&appid=${API_KEY}&units=metric`
  );
  let jsonResponse = await response.json();
  console.log(jsonResponse);
  let result = {
    city: city,
    temp: jsonResponse.main.temp,
    temp_Min: jsonResponse.main.temp_min,
    temp_Max: jsonResponse.main.temp_max,
    humidity: jsonResponse.main.humidity,
    feels_Like: jsonResponse.main.feels_Like,
    weather: jsonResponse.weather[0].description,
  };
  console.log(result);
  return result;
// eslint-disable-next-line no-unused-vars
} catch(err) {
 throw error;
}
};

let handleChange = (event) => {
    setCity(event.target.value);
};

let handleSubmit = async (event) => {
  try {
    event.preventDefault();
    console.log(city);
    setCity("");
   let newInfo= await getWeatherInfo();
   updateInfo(newInfo);
  // eslint-disable-next-line no-unused-vars
  } catch(err) {
    setError(true);
  }
};

    return (
        <div className='SearchBox'>
           <form onSubmit={handleSubmit}>
              <TextField
               id="city" 
               label="City Name" 
               variant="outlined"
                required 
                value={city}
                onChange={handleChange}
                />
              <br></br>
              <br></br>
                <Button variant="contained" type="submit">
                  Search
               </Button>
               {error && <p style={{color:"red"}}>No such place exists!</p>}
           </form>
        </div>
    )
}