import { useEffect, useState } from "react";
import { getMovies } from "../services/movieApi";
import MovieModal from "../components/MovieModal";
import useStore from "../store/useStore";

function Movies() {
    const categories = useStore((state) => state.categories);

    const [movieMap, setMovieMap] = useState({});
    const [selectedMovie, setSelectedMovie] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchAllMovies = async () => {
            if (!categories || categories.length === 0) return;

            setLoading(true);

            try {
                const result = {};

                for (let i = 0; i < categories.length; i++) {
                    const category = categories[i];

                    try {
                        const data = await getMovies(category);
                        result[category] = data || [];
                    } catch (err) {
                        result[category] = [];
                    }
                }

                setMovieMap(result);
            } catch (error) {
                console.log("Movie API error:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchAllMovies();
    }, [categories]);

    if (loading) {
        return (
            <div className="text-white p-6">
                Loading movies...
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-black text-white p-6">
            <h1 className="text-4xl font-bold mb-8">
                Entertainment
            </h1>

            {categories.map((category) => (
                <div key={category} className="mb-10">
                    <h2 className="text-2xl mb-4 font-semibold">
                        {category} Movies
                    </h2>

                    <div className="grid grid-cols-5 gap-4">
                        {(movieMap[category] || []).length === 0 ? (
                            <p className="text-gray-400 col-span-5">
                                No movies found
                            </p>
                        ) : (
                            movieMap[category]
                                .slice(0, 10)
                                .map((movie) => (
                                    <div
                                        key={movie.id}
                                        onClick={() => setSelectedMovie(movie)}
                                        className="bg-zinc-800 rounded-lg p-2 cursor-pointer hover:scale-105 transition"
                                    >
                                        <img
                                            src={
                                                movie.poster_path
                                                    ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
                                                    : "https://via.placeholder.com/300"
                                            }
                                            className="rounded mb-2 w-full h-48 object-cover"
                                            alt={movie.title}
                                        />

                                        <p className="text-sm font-medium">
                                            {movie.title}
                                        </p>

                                        <p className="text-xs text-gray-400">
                                            {movie.release_date}
                                        </p>
                                    </div>
                                ))
                        )}
                    </div>
                </div>
            ))}

            <MovieModal
                movie={selectedMovie}
                onClose={() => setSelectedMovie(null)}
            />
        </div>
    );
}

export default Movies;