import { useEffect, useState } from "react";
import { getNews } from "../services/apiServices";

function NewsWidget() {
    const [articles, setArticles] = useState([]);
    const [index, setIndex] = useState(0);

    useEffect(() => {
        loadNews();
    }, []);

    useEffect(() => {
        if (articles.length === 0) return;

        const interval = setInterval(() => {
            setIndex((prev) =>
                prev === articles.length - 1 ? 0 : prev + 1
            );
        }, 2000);

        return () => clearInterval(interval);
    }, [articles]);

    const loadNews = async () => {
        try {
            const data = await getNews();
            setArticles(data);
        } catch (error) {
            console.log(error);
        }
    };

    if (articles.length === 0) {
        return (
            <div className="bg-white rounded-xl p-4">
                Loading News...
            </div>
        );
    }

    return (
        <div className="bg-white rounded-xl overflow-hidden h-full">
            <img
                src={
                    articles[index].image ||
                    "https://via.placeholder.com/600x300?text=News"
                }
                alt="news"
                className="w-full h-[250px] object-cover"
            />

            <div className="p-4">
                <h2 className="font-bold text-xl mb-2">
                    {articles[index].title}
                </h2>

                <p className="text-gray-600">
                    {articles[index].description}
                </p>
            </div>
        </div>
    );
}

export default NewsWidget;