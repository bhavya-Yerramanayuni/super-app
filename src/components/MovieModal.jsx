import { useEffect, useState } from "react";
import {
    getMovieDetails,
    getMovieCredits,
} from "../services/movieApi";

function MovieModal({ movie, onClose }) {
    const [details, setDetails] = useState(null);
    const [cast, setCast] = useState([]);

    useEffect(() => {
        if (!movie) return;

        const fetchData = async () => {
            try {
                const movieDetails =
                    await getMovieDetails(movie.id);

                const movieCast =
                    await getMovieCredits(movie.id);

                setDetails(movieDetails);
                setCast(movieCast.slice(0, 5));
            } catch (error) {
                console.log(error);
            }
        };

        fetchData();
    }, [movie]);

    if (!movie) return null;

    return (
        <div
            className="fixed inset-0 bg-black/80 flex justify-center items-center z-50"
            onClick={onClose}
        >
            <div
                className="bg-[#1E2343] text-white p-6 rounded-xl w-[600px] max-h-[90vh] overflow-y-auto"
                onClick={(e) =>
                    e.stopPropagation()
                }
            >
                {!details ? (
                    <p>Loading...</p>
                ) : (
                    <>
                        <img
                            src={
                                details.poster_path
                                    ? `https://image.tmdb.org/t/p/w500${details.poster_path}`
                                    : "https://via.placeholder.com/300"
                            }
                            alt={details.title}
                            className="w-full h-80 object-cover rounded mb-4"
                        />

                        <h2 className="text-3xl font-bold mb-3">
                            {details.title}
                        </h2>

                        <p className="mb-2">
                            <strong>Genre:</strong>{" "}
                            {details.genres
                                ?.map((g) => g.name)
                                .join(", ")}
                        </p>

                        <p className="mb-2">
                            <strong>Rating:</strong>{" "}
                            {details.vote_average}
                        </p>

                        <p className="mb-2">
                            <strong>Runtime:</strong>{" "}
                            {details.runtime} mins
                        </p>

                        <p className="mb-2">
                            <strong>Cast:</strong>{" "}
                            {cast
                                .map((actor) => actor.name)
                                .join(", ")}
                        </p>

                        <p className="mt-4 text-gray-300">
                            {details.overview}
                        </p>

                        <button
                            onClick={onClose}
                            className="mt-6 bg-red-500 hover:bg-red-600 px-4 py-2 rounded"
                        >
                            Close
                        </button>
                    </>
                )}
            </div>
        </div>
    );
}

export default MovieModal;