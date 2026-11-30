"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";

export default function EditUserPage() {
  const params = useParams();
  const id = params.id;

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(true);

  // ======== GET USER ========
  useEffect(() => {
    async function loadUser() {
      try {
        const res = await fetch(`http://localhost:5000/users/${id}`);

        if (!res.ok) {
          return;
        }

        const user = await res.json();

        setName(user.name);
        setEmail(user.email);
      } catch (error) {
        console.log("Error:", error);
      } finally {
        setLoading(false);
      }
    }

    loadUser();
  }, [id]);

  // ======== UPDATE USER ========
  const handleSubmit = async (e) => {
    e.preventDefault();

    const updatedUser = {
      name: name,
      email: email,
    };

    try {
      const res = await fetch(`http://localhost:5000/users/${id}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(updatedUser),
      });

      const data = await res.json();

      if (res.ok) {
        alert("User Updated Successfully!");
      } else {
        alert(data.message || "Failed to update user!");
      }
    } catch (error) {
      console.log("Error:", error);
      alert("Something went wrong!");
    }
  };

  if (loading) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-gray-100">
        <p className="text-lg font-medium text-gray-500">Loading User...</p>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-gray-100 p-5 md:p-10">
      <div className="mx-auto max-w-3xl">
        {/* Header */}
        <div className="mb-8">
          <p className="mb-2 text-sm font-semibold text-blue-600">
            USER MANAGEMENT SYSTEM
          </p>

          <h1 className="text-3xl font-bold text-gray-900">Edit User</h1>

          <p className="mt-2 text-gray-500">
            Update the user's information below.
          </p>
        </div>

        {/* Form Card */}
        <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm md:p-8">
          <div className="mb-6">
            <h2 className="text-xl font-bold text-gray-900">
              User Information
            </h2>

            <p className="mt-1 text-sm text-gray-500">
              Make changes to the user details.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Name */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-gray-700">
                Full Name
              </label>

              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter user's name"
                className="w-full rounded-lg border border-gray-300 px-4 py-3 text-gray-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                required
              />
            </div>

            {/* Email */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-gray-700">
                Email Address
              </label>

              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter user's email"
                className="w-full rounded-lg border border-gray-300 px-4 py-3 text-gray-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                required
              />
            </div>

            {/* Buttons */}
            <div className="flex flex-wrap gap-3 border-t border-gray-100 pt-5">
              <button
                type="submit"
                className="rounded-lg bg-blue-600 px-6 py-3 font-medium text-white transition hover:bg-blue-700"
              >
                Update User
              </button>

              <Link
                href={`/users/${id}`}
                className="rounded-lg border border-gray-300 px-6 py-3 font-medium text-gray-700 transition hover:bg-gray-100"
              >
                Cancel
              </Link>
            </div>
          </form>
        </div>

        {/* Footer */}
        <p className="mt-8 text-center text-sm text-gray-400">
          User Management System · Built with Next.js, Express & MongoDB
        </p>
      </div>
    </main>
  );
}
