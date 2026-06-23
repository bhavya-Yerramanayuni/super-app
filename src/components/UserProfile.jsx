import useStore from "../store/useStore";

function UserProfile() {
    const user = useStore((state) => state.user);
    const categories = useStore(
        (state) => state.categories
    );

    return (
        <div className="bg-purple-600 rounded-xl p-4 text-white">
            <div className="flex items-center gap-3 mb-4">
                <img
                    src="https://i.pravatar.cc/80"
                    alt="profile"
                    className="w-16 h-16 rounded-full"
                />

                <div>
                    <h2 className="font-bold text-lg">
                        {user?.name}
                    </h2>

                    <p>{user?.email}</p>

                    <p>{user?.username}</p>

                    <p>{user?.mobile}</p>
                </div>
            </div>

            <div className="flex flex-wrap gap-2">
                {categories.map((item) => (
                    <span
                        key={item}
                        className="bg-purple-800 px-3 py-1 rounded-full text-sm"
                    >
                        {item}
                    </span>
                ))}
            </div>
        </div>
    );
}

export default UserProfile;