import React, { useContext } from "react";
import { useForm } from "react-hook-form";
import { Auth } from "../context/AuthContext";
import { useNavigate } from "react-router";

const Register = () => {


    let { registeredUsers, setRegisteredUsers } = useContext(Auth)

    const {
        register,
        handleSubmit,
        reset,
        formState: { errors },
    } = useForm();

    const onRegister = (data) => {
        console.log(data);
        let arr = [...registeredUsers, data]
        setRegisteredUsers(arr)
        localStorage.setItem('reg users', JSON.stringify(arr))
        alert("user registered")
        reset()

    };

    let navigate = useNavigate()

    return (
        <div className="min-h-screen bg-[#020B2D] text-white flex">

            {/* Left Side */}
            <div className="w-1/2 flex flex-col justify-center px-20">

                <div className="inline-block w-fit border border-orange-500/20 bg-[#1A1020] rounded-full px-5 py-2 text-orange-400 tracking-[5px] mb-8">
                    CINEVIEW
                </div>

                <h1 className="text-5xl font-bold leading-tight max-w-xl">
                    Join the Cinema
                    <br />
                    Community
                </h1>

                <p className="text-gray-300 text-xl mt-5 max-w-2xl">
                    Create an account and unlock a personalized movie experience like no
                    other.
                </p>

                <div className="mt-10 space-y-6">

                    <div className="flex gap-4">
                        <span className="text-3xl">⭐</span>
                        <div>
                            <h3 className="font-semibold text-xl">
                                Personalized Recommendations
                            </h3>
                            <p className="text-gray-400">
                                Get movie suggestions based on your favorites.
                            </p>
                        </div>
                    </div>

                    <div className="flex gap-4">
                        <span className="text-3xl">📱</span>
                        <div>
                            <h3 className="font-semibold text-xl">
                                Sync Across Devices
                            </h3>
                            <p className="text-gray-400">
                                Access your watchlist from anywhere.
                            </p>
                        </div>
                    </div>

                    <div className="flex gap-4">
                        <span className="text-3xl">🎁</span>
                        <div>
                            <h3 className="font-semibold text-xl">
                                Exclusive Features
                            </h3>
                            <p className="text-gray-400">
                                Enjoy advanced filters and collections.
                            </p>
                        </div>
                    </div>

                </div>
            </div>

            {/* Right Side */}
            <div className="w-1/2 flex justify-center items-center">

                <div className="w-125 border border-gray-800 rounded-[30px] p-8">

                    <p className="text-center text-orange-400 tracking-[6px] uppercase text-sm">
                        Get Started
                    </p>

                    <h2 className="text-center text-4xl font-bold mt-3">
                        Create Account
                    </h2>

                    <p className="text-center text-gray-400 mt-2">
                        Join thousands of movie enthusiasts
                    </p>

                    <form
                        onSubmit={handleSubmit(onRegister)}
                        className="mt-8 space-y-4"
                    >
                        {/* Name */}
                        <div>
                            <label className="font-medium">
                                Full Name
                            </label>

                            <input
                                type="text"
                                placeholder="Your name"
                                {...register("fullname", {
                                    required: "Name is required",
                                })}
                                className="w-full mt-2 bg-[#07173D] border border-gray-800 rounded-full px-5 py-3 outline-none"
                            />

                            {errors.fullname && (
                                <p className="text-red-500 text-sm mt-1">
                                    {errors.fullname.message}
                                </p>
                            )}
                        </div>

                        {/* Email */}
                        <div>
                            <label className="font-medium">
                                Email Address
                            </label>

                            <input
                                type="email"
                                placeholder="you@example.com"
                                {...register("email", {
                                    required: "Email is required",
                                })}
                                className="w-full mt-2 bg-[#07173D] border border-gray-800 rounded-full px-5 py-3 outline-none"
                            />

                            {errors.email && (
                                <p className="text-red-500 text-sm mt-1">
                                    {errors.email.message}
                                </p>
                            )}
                        </div>

                        {/* Password */}
                        <div>
                            <label className="font-medium">
                                Password
                            </label>

                            <input
                                type="password"
                                placeholder="Create a strong password"
                                {...register("password", {
                                    required: "Password is required",
                                    minLength: {
                                        value: 6,
                                        message: "Minimum 6 characters",
                                    },
                                })}
                                className="w-full mt-2 bg-[#07173D] border border-gray-800 rounded-full px-5 py-3 outline-none"
                            />

                            {errors.password && (
                                <p className="text-red-500 text-sm mt-1">
                                    {errors.password.message}
                                </p>
                            )}
                        </div>

                        {/* Button */}
                        <button
                            type="submit"
                            className="w-full py-3 rounded-full bg-linear-to-r from-orange-500 to-red-500 text-black font-bold mt-2"
                        >
                            Create Account
                        </button>
                    </form>

                    <div className="flex items-center gap-3 my-5">
                        <div className="flex-1 h-px bg-gray-800"></div>

                        <span className="text-gray-400 text-sm">
                            Already a member?
                        </span>

                        <div className="flex-1 h-px bg-gray-800"></div>
                    </div>

                    <button onClick={() => {
                        navigate('/')
                    }} className="w-full py-3 rounded-full border border-orange-500 text-orange-400 font-bold">
                        Sign In
                    </button>

                </div>
            </div>

        </div>
    );
};

export default Register;