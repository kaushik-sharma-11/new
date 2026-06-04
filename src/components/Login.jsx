import React, { useContext } from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router";
import { Auth } from "../context/AuthContext";

const Login = () => {
    const {
        register,
        handleSubmit,
        reset,
        formState: { errors },
    } = useForm();

    let navigate = useNavigate()


    let { registeredUsers, loggedUser,setLoggedUser } = useContext(Auth)

    let onLogin = (data) => {

        console.log(data)

        let user = registeredUsers.find((elem) => elem.gmail === data.gmail && elem.password === data.password)

        console.log(user)

        if (user) {

            alert('user logged in ')
            setLoggedUser(user)

            localStorage.setItem('log user', JSON.stringify(user))
            navigate('/home')

        } else {

            alert('login failed')

        }

        reset()
    }

    return (
        <div className="min-h-screen bg-[#020B2D] text-white flex">

            {/* Left Side */}
            <div className="w-1/2 flex flex-col justify-center px-20">

                <div className="inline-block w-fit border border-orange-500/20 bg-[#1A1020] rounded-full px-5 py-2 text-orange-400 tracking-[5px] mb-8">
                    CINEVIEW
                </div>

                <h1 className="text-5xl font-bold leading-tight max-w-xl">
                    Welcome to Your
                    <br />
                    Cinema Hub
                </h1>

                <p className="text-gray-300 text-xl mt-5 max-w-2xl">
                    Discover blockbuster trailers, save your favorite movies,
                    and build your ultimate watchlist.
                </p>

            </div>

            {/* Right Side */}
            <div className="w-1/2 flex justify-center items-center">

                <div className="w-125 border border-gray-800 rounded-[30px] p-8">

                    <p className="text-center text-orange-400 tracking-[6px] uppercase text-sm">
                        Welcome Back
                    </p>

                    <h2 className="text-center text-4xl font-bold mt-3">
                        Sign In
                    </h2>

                    <p className="text-center text-gray-400 mt-2">
                        Access your personalized cinema experience
                    </p>

                    <form
                        onSubmit={handleSubmit(onLogin)}
                        className="mt-8 space-y-4"
                    >

                        {/* Email */}
                        <div>
                            <label className="font-medium">
                                Email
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
                                placeholder="Enter your password"
                                {...register("password", {
                                    required: "Password is required",
                                })}
                                className="w-full mt-2 bg-[#07173D] border border-gray-800 rounded-full px-5 py-3 outline-none"
                            />

                            {errors.password && (
                                <p className="text-red-500 text-sm mt-1">
                                    {errors.password.message}
                                </p>
                            )}
                        </div>

                        <button
                            type="submit"
                            className="w-full py-3 rounded-full bg-linear-to-r from-orange-500 to-red-500 text-black font-bold mt-2"
                        >
                            Sign In
                        </button>

                    </form>

                    <div className="flex items-center gap-3 my-5">
                        <div className="flex-1 h-px bg-gray-800"></div>

                        <span className="text-gray-400 text-sm">
                            New to CINEVIEW?
                        </span>

                        <div className="flex-1 h-px bg-gray-800"></div>
                    </div>

                    <button onClick={() => {
                        navigate('/register')
                    }} className="w-full py-3 rounded-full border border-orange-500 text-orange-400 font-bold">
                        Create Account
                    </button>

                </div>

            </div>

        </div>
    );
};

export default Login;