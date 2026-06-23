import UserProfile from "../components/UserProfile";
import WeatherWidget from "../components/WeatherWidget";
import NewsWidget from "../components/NewsWidget";
import NotesWidget from "../components/NotesWidget";
import TimerWidget from "../components/TimerWidget";
import { Link } from "react-router-dom";
function Dashboard() {
    return (
        <div className="min-h-screen bg-black p-6">
            <div className="grid grid-cols-3 gap-4">

                <div className="space-y-4">
                    <UserProfile />
                    <WeatherWidget />
                </div>

                <NewsWidget />

                <div className="space-y-4">
                    <NotesWidget />
                    <TimerWidget />
                </div>

            </div>
            <div className="mt-6">
                <Link
                    to="/movies"
                    className="bg-green-600 text-white px-6 py-3 rounded"
                >
                    Browse Movies
                </Link>
            </div>
        </div>
    );
}

export default Dashboard;