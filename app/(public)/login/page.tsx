"use client";
import Link from "next/link";
import React, { useState } from "react";
import axios from "axios";
import { useRouter } from "next/navigation";
import { toast } from "react-hot-toast";

const Login=()=>{
  const router = useRouter();
  const [form, setForm] = useState({ email: "", password: "" });
  const [buttonDisabled, setButtonDisabled] = React.useState(false);
  const [loading, setLoading] = React.useState(false);

  const handleLogin = async () => {
    try {
      setLoading(true);
      const response = await axios.post("/api/auth/login", form);
      if (response.data.success) {
        router.push("/dashboard");
        console.log("Login success", response.data);
        toast.error(response.data?.message);
      }
    } catch (error: any) {
      console.log("Login failed", error.message);

      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="w-full max-w-[480px] mx-auto space-y-5">
            <h1 className="md:text-3xl text-2xl font-bold text-center text-gray-800">{loading ? "Processing" : "Sign in to your account"}</h1>

      <div className="account-box">
        <div className="w-full">
          <label htmlFor="email" className="form-label w-full block mb-2 font-semibold text-gray-600">Email</label>
          <input
            type="email"
            placeholder="Email"
            className="w-full p-2 border border-gray-300 rounded-lg mb-4 focus:outline-none focus:border-primary-600 text-gray-800"
            onChange={(e) => setForm({ ...form, email: e.target.value })}
          />
        </div>

        <div className="w-full">
          <label htmlFor="password" className="form-label w-full block mb-2 font-semibold text-gray-600">Password</label>
          <input
            type="password"
            placeholder="Password"
            className="w-full p-2 border border-gray-300 rounded-lg mb-4 focus:outline-none focus:border-primary-600 text-gray-800"
            onChange={(e) => setForm({ ...form, password: e.target.value })}
          />
        </div>

        <div className="w-full">
          <button
            onClick={handleLogin}
            className="px-5 py-2.5 w-full text-white border border-primary-600 rounded-lg mb-4 focus:outline-none focus:border-gray-600 bg-primary-500"
          >
            Login
          </button>
        </div>

        <p className="text-gray-600">Don't have an account? <Link href="/signup" className="font-semibold text-primary-500">Sign Up</Link></p>
      </div>
    </div>
  );
}

export default Login
