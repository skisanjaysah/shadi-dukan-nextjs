"use client";
import Link from "next/link";
import React, { useEffect } from "react";
import { useRouter } from "next/navigation";
import axios from "axios";
import { toast } from "react-hot-toast";

const SignupPage = () => {
    const router = useRouter();
    const [user, setUser] = React.useState({
        email: "",
        password: "",
    })
    const [buttonDisabled, setButtonDisabled] = React.useState(false);
    const [loading, setLoading] = React.useState(false);

    const onSignup = async () => {
        try {
            setLoading(true);
            const response = await axios.post("/api/auth/signup", user);
            console.log("Signup success", response.data);
            toast.error(response.data?.message);
            router.push("/login");

        } catch (error: any) {
            console.log("Signup failed", error.message);

            toast.error(error.message);
        } finally {
            setLoading(false);
        }
    }

    return (
        <div className="w-full max-w-[480px] mx-auto space-y-5">
            <h1 className="md:text-3xl text-2xl font-bold text-center text-gray-800">{loading ? "Processing" : "Sign up to your account"}</h1>
            <div className="account-box">
                <div className="w-full">
                    <label htmlFor="email" className="form-label w-full block mb-2 font-semibold text-gray-600">Email</label>
                    <input
                        className="w-full p-2 border border-gray-300 rounded-lg mb-4 focus:outline-none focus:border-primary-600 text-gray-800"
                        id="email"
                        type="text"
                        value={user.email}
                        onChange={(e) => setUser({ ...user, email: e.target.value })}
                        placeholder="email"
                    />
                </div>
                <div className="w-full">
                    <label htmlFor="password" className="form-label w-full block mb-2 font-semibold text-gray-600">Password</label>
                    <input
                        className="w-full p-2 border border-gray-300 rounded-lg mb-4 focus:outline-none focus:border-primary-600 text-gray-800"
                        id="password"
                        type="password"
                        value={user.password}
                        onChange={(e) => setUser({ ...user, password: e.target.value })}
                        placeholder="password"
                    />
                </div>
                <div className="w-full">
                <button
                    onClick={onSignup}
                    className="px-5 py-2.5 w-full text-white border border-primary-600 rounded-lg mb-4 focus:outline-none focus:border-gray-600 bg-primary-500">{buttonDisabled ? "No signup" : "Signup"}
                    </button>
                </div>
                <p className="text-gray-600">Already have an account? <Link href="/login" className="font-semibold text-primary-500">Sign In</Link></p>
            </div>
        </div>
    )

}

export default SignupPage