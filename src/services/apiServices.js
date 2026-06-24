import axios from "axios";

const WEATHER_API_KEY = "2ac82d1b170343ca38c869f4cb615923";
const NEWS_API_KEY = "02fd3ddb08b94e6caa8a6eead85ad56e";

export const getWeather = async () => {
    const response = await axios.get(
        `https://api.openweathermap.org/data/2.5/weather?q=Bangalore&appid=${WEATHER_API_KEY}&units=metric`
    );

    return response.data;
};

export const getNews = async () => {
    const response = await axios.get(
        `https://gnews.io/api/v4/top-headlines?category=general&lang=en&apikey=687bf60dcbe99026e77186c917e02f9f`
    );

    return response.data.articles;
};