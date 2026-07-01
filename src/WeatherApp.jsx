import SearchBox from "./SearchBox"
import InfoBox from "./InfoBox"
import { useState } from "react"
export default function () {
    const [weatherInfo, setWeatherInfo] = useState({
        city: "Hisar",
        feelsLike: 39.7,
        humidity: 22,
        temp: 39.79,
        tempMax: 39.79,
        tempMin: 39.79,
        weather: "clear sky",
    });

    let updateInfo = (newInfo) => {
        setWeatherInfo(newInfo);
    }

    return (
        <div style={{ textAlign: "center" }}>
            <h2>Weather App by Kartik Ahlawat</h2>
            <SearchBox updateInfo={updateInfo} />
            <InfoBox info={weatherInfo} />
            <p>
                Hint: Search <b>Kuwait City</b> for hot weather ☀️, 
                <b> Mawsynram</b> for rainy weather 🌧️,
                and <b> Alaska</b> for cold weather ❄️.
            </p>
        </div>
    )
}
