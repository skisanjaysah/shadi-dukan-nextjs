"use client";

import { useState } from "react";
import axios from "axios";
import { useRouter } from "next/navigation";

export default function UpdateProfilePage() {
  const router = useRouter();

  const [form, setForm] = useState({
    username: "",
    email: "",
    password: ""
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async () => {
    try {
      setLoading(true);
      await axios.put("/api/user/update", form);

      alert("Profile Updated Successfully!");
      router.push("/dashboard");
    } catch (error: any) {
      alert(error.response?.data?.error || "Update failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-xl mx-auto bg-white p-8 rounded-xl shadow">
      <h1 className="text-2xl font-bold mb-6">Update Profile</h1>

      <div className="flex flex-col gap-4">

        <input
          type="text"
          name="username"
          placeholder="New Username"
          className="border p-3 rounded-md"
          value={form.username}
          onChange={handleChange}
        />

        <input
          type="email"
          name="email"
          placeholder="New Email"
          className="border p-3 rounded-md"
          value={form.email}
          onChange={handleChange}
        />

        <input
          type="password"
          name="password"
          placeholder="New Password"
          className="border p-3 rounded-md"
          value={form.password}
          onChange={handleChange}
        />

        <button
          onClick={handleSubmit}
          disabled={loading}
          className="bg-blue-600 text-white py-3 rounded-md"
        >
          {loading ? "Updating..." : "Update Profile"}
        </button>

      </div>
    </div>
  );
}
