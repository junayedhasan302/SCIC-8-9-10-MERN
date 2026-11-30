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
    return <h1 className="p-6 text-2xl">Loading User...</h1>;
  }

  return (
    <main className="min-h-screen bg-gray-100 p-6">
      <h1 className="mb-2 text-3xl font-bold">Edit User</h1>

      <p className="mb-6 text-gray-600">Update user information.</p>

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
            className="w-full rounded border p-3"
            required
          />
        </div>

        <button
          type="submit"
          className="rounded bg-blue-600 px-5 py-3 text-white hover:bg-blue-700"
        >
          Update User
        </button>

        <Link href={`/users/${id}`} className="ml-4 text-blue-600 underline">
          Cancel
        </Link>
      </form>
    </main>
  );
}
