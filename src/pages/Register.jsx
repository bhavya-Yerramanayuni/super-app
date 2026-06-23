import { useState } from "react";
import { useNavigate } from "react-router-dom";
import useStore from "../store/useStore";

function Register() {
    const navigate = useNavigate();

    const setUser = useStore(
        (state) => state.setUser
    );

    const [formData, setFormData] = useState({
        name: "",
        username: "",
        email: "",
        mobile: "",
    });

    const [errors, setErrors] = useState({});

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]:
                e.target.value,
        });
    };

    const validate = () => {
        let newErrors = {};

        if (!formData.name.trim()) {
            newErrors.name =
                "Name is required";
        }

        if (!formData.username.trim()) {
            newErrors.username =
                "Username is required";
        } else if (
            !/^[a-zA-Z0-9]+$/.test(
                formData.username
            )
        ) {
            newErrors.username =
                "Only letters and numbers allowed";
        }

        if (
            !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(
                formData.email
            )
        ) {
            newErrors.email =
                "Invalid Email";
        }

        if (
            !/^\d{10}$/.test(
                formData.mobile
            )
        ) {
            newErrors.mobile =
                "Mobile must be 10 digits";
        }

        return newErrors;
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        const validationErrors =
            validate();

        if (
            Object.keys(
                validationErrors
            ).length > 0
        ) {
            setErrors(
                validationErrors
            );
            return;
        }

        setUser(formData);

        navigate("/categories");
    };

    return (
        <div className="min-h-screen bg-[#1f1f1f] flex justify-center items-center">
            <form
                onSubmit={handleSubmit}
                className="bg-white p-8 rounded-xl w-[400px] shadow-lg"
            >
                <h1 className="text-black text-3xl font-bold mb-6">
                    Registration
                </h1>

                <input
                    type="text"
                    name="name"
                    placeholder="Name"
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full p-3 rounded mb-2"
                />

                {errors.name && (
                    <p className="text-red-500 mb-2">
                        {errors.name}
                    </p>
                )}

                <input
                    type="text"
                    name="username"
                    placeholder="Username"
                    value={formData.username}
                    onChange={handleChange}
                    className="w-full p-3 rounded mb-2"
                />

                {errors.username && (
                    <p className="text-red-500 mb-2">
                        {errors.username}
                    </p>
                )}

                <input
                    type="email"
                    name="email"
                    placeholder="Email"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full p-3 rounded mb-2"
                />

                {errors.email && (
                    <p className="text-red-500 mb-2">
                        {errors.email}
                    </p>
                )}

                <input
                    type="text"
                    name="mobile"
                    placeholder="Mobile Number"
                    value={formData.mobile}
                    onChange={handleChange}
                    className="w-full p-3 rounded mb-2"
                />

                {errors.mobile && (
                    <p className="text-red-500 mb-2">
                        {errors.mobile}
                    </p>
                )}

                <button
                    type="submit"
                    className="w-full bg-green-600 text-white p-3 rounded mt-4 hover:bg-green-700"
                >
                    Continue
                </button>
            </form>
        </div>
    );
}

export default Register;