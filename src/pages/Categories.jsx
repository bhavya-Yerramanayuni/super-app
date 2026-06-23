import { useState } from "react";
import { useNavigate } from "react-router-dom";
import useStore from "../store/useStore";

function Categories() {
    const navigate = useNavigate();

    const setCategories = useStore(
        (state) => state.setCategories
    );

    const genres = [
        "Action",
        "Comedy",
        "Drama",
        "Music",
        "Sports",
        "Thriller",
        "Fantasy",
        "Romance",
    ];

    const [selected, setSelected] = useState([]);

    const toggleCategory = (category) => {
        if (selected.includes(category)) {
            setSelected(
                selected.filter(
                    (item) => item !== category
                )
            );
        } else {
            setSelected([
                ...selected,
                category,
            ]);
        }
    };

    const handleContinue = () => {
        setCategories(selected);

        navigate("/dashboard");
    };

    return (
        <div className="min-h-screen bg-[#1f1f1f] flex flex-col items-center justify-center p-8">
            <h1 className="text-white text-4xl font-bold mb-4">
                Select Categories
            </h1>

            <p className="text-gray-300 mb-8">
                Choose at least 3 categories
            </p>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl">
                {genres.map((genre) => (
                    <div
                        key={genre}
                        onClick={() =>
                            toggleCategory(genre)
                        }
                        className={`cursor-pointer p-6 rounded-xl text-center font-semibold transition duration-300
            ${selected.includes(genre)
                                ? "bg-green-500 text-white scale-105"
                                : "bg-white text-black"
                            }`}
                    >
                        {genre}
                    </div>
                ))}
            </div>

            <button
                onClick={handleContinue}
                disabled={selected.length < 3}
                className={`mt-8 px-8 py-3 rounded text-white
        ${selected.length >= 3
                        ? "bg-green-600 hover:bg-green-700"
                        : "bg-gray-500 cursor-not-allowed"
                    }`}
            >
                Continue
            </button>

            {selected.length < 3 && (
                <p className="text-red-400 mt-4">
                    Select at least 3 categories
                </p>
            )}
        </div>
    );
}

export default Categories;