import axios from "axios";

const API_KEY = "f7d42fa0c57af933e1755bb86d20e3f3";

export const getMovies = async (genre) => {
    const genreMap = {
        Action: 28,
        Comedy: 35,
        Drama: 18,
        Romance: 10749,
        Thriller: 53,
        Fantasy: 14,
        Music: 10402,
    };

    if (genre === "Sports") {
        const response = await axios.get(
            `https://api.themoviedb.org/3/search/movie?api_key=${API_KEY}&query=sport`
        );

        return response.data.results || [];
    }

    const genreId = genreMap[genre];

    if (!genreId) {
        return [];
    }

    const response = await axios.get(
        `https://api.themoviedb.org/3/discover/movie?api_key=${API_KEY}&with_genres=${genreId}`
    );

    return response.data.results || [];
};

export const getMovieDetails = async (movieId) => {
    const response = await axios.get(
        `https://api.themoviedb.org/3/movie/${movieId}?api_key=${API_KEY}`
    );

    return response.data;
};

export const getMovieCredits = async (movieId) => {
    const response = await axios.get(
        `https://api.themoviedb.org/3/movie/${movieId}/credits?api_key=${API_KEY}`
    );

    return response.data.cast || [];
};
