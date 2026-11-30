"use client";

import { useState } from "react";
import Link from "next/link";

export default function AddUserPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    const newUser = {
      name: name,
      email: email,
    };

    try {
      const res = await fetch("http://localhost:5000/users", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(newUser),
      });

      const data = await res.json();

      if (res.ok) {
        alert("User Added Successfully!");

        setName("");
        setEmail("");
      } else {
        alert(data.message || "Failed to add user!");
      }
    } catch (error) {
      console.log("Error:", error);
      alert("Something went wrong!");
    }
  };

  return (
    <main className="min-h-screen bg-gray-100 p-6">
      <h1 className="mb-2 text-3xl font-bold">Add New User</h1>

      <p className="mb-6 text-gray-600">Enter user information below.</p>

      <form
        onSubmit={handleSubmit}
        className="max-w-md space-y-4 rounded bg-white p-6"
      >
        <div>
          <label className="mb-2 block font-medium">Name</label>

          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Enter name"
            className="w-full rounded border p-3"
            required
          />
        </div>

        <div>
          <label className="mb-2 block font-medium">Email</label>

          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter email"
            className="w-full rounded border p-3"
            required
          />
        </div>

        <button
          type="submit"
          className="rounded bg-blue-600 px-5 py-3 text-white hover:bg-blue-700"
        >
          Add User
        </button>

        <Link href="/users" className="ml-4 text-blue-600 underline">
          Back to Users
        </Link>
      </form>
    </main>
  );
}
