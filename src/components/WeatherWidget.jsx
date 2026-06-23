import { useEffect, useState } from "react";
import { getWeather } from "../services/apiServices";

function WeatherWidget() {
    const [weather, setWeather] = useState(null);

    useEffect(() => {
        loadWeather();
    }, []);

    const loadWeather = async () => {
        try {
            const data = await getWeather();
            setWeather(data);
        } catch (error) {
            console.log(error);
        }
    };

    if (!weather) {
        return (
            <div className="bg-[#101744] rounded-xl p-5 text-white">
                Loading Weather...
            </div>
        );
    }

    return (
        <div className="bg-[#101744] rounded-xl overflow-hidden text-white">
            <div className="bg-[#FF4F6D] p-2 flex justify-between">
                <span>Weather</span>
                <span>{weather.name}</span>
            </div>

            <div className="p-5">
                <div className="flex justify-between items-center">
                    <div>
                        <h2 className="text-5xl font-bold">
                            {Math.round(weather.main.temp)}°C
                        </h2>

                        <p className="mt-2">
                            {weather.weather[0].main}
                        </p>
                    </div>

                    <div className="text-5xl">
                        ☁️
                    </div>
                </div>

                <div className="grid grid-cols-3 gap-4 mt-6 text-center">
                    <div>
                        <p className="text-sm">Pressure</p>
                        <p>{weather.main.pressure}</p>
                    </div>

                    <div>
                        <p className="text-sm">Wind</p>
                        <p>{weather.wind.speed}</p>
                    </div>

                    <div>
                        <p className="text-sm">Humidity</p>
                        <p>{weather.main.humidity}%</p>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default WeatherWidget;