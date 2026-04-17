import {useState} from "react";
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';

export default function SearchBox({updateInfo}){
  let [city, setCity] = useState("");
  let [error, setError] = useState(false);
  const API_URL = "https://api.openweathermap.org/data/2.5/weather";
  const API_KEY = "ba1955e1cd4b6ea6d1bca88b96d5d62d";

  let getWeatherInfo = async () => {
   try {
     let response = await fetch(
      `${API_URL}?q=${city}&appid=${API_KEY}&units=metric`
    );
    let jsonResponse = await response.json();

    let result = {
      city: city,
      temp: jsonResponse.main.temp,
      tempMin: jsonResponse.main.temp_min,
      tempMax: jsonResponse.main.temp_max,
      humidity: jsonResponse.main.humidity,
      feelsLike: jsonResponse.main.feels_like,
      weather: jsonResponse.weather[0].description,
    };
    
    return result;
   }catch(error){
     throw new Error("City not found");
   }
  };

  let handleChange = (event) => {
    setCity(event.target.value);
  };

  let handleSubmit = async (event) => {
    try {
      event.preventDefault();
    console.log(city);
   
    let newInfo = await getWeatherInfo();
    updateInfo(newInfo);
     setCity("");
     setError(false);
    }catch(err){
      setError(true);
    }
  };

  return (
    <div className="SearchBox">
      <form onSubmit={handleSubmit}>
      <TextField 
      id="city" 
      label="City Name" 
      variant="outlined"
       required value={city}
       onChange={handleChange}
       />
      <br /> <br />
       <Button variant="contained" type="submit">Search</Button>
       {error && <p style={{color:"red"}}>No such place exists!</p>}
      </form>
    </div>
  );
} 
