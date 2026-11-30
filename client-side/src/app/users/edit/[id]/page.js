"use client";

import { useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";

export default function EditUserPage() {
  const params = useParams();
  const id = params.id;

  // Temporary user data
  const users = [
    { id: 1, name: "Rahim", email: "rahim@gmail.com" },
    { id: 2, name: "Karim", email: "karim@gmail.com" },
    { id: 3, name: "Nusrat", email: "nusrat@gmail.com" },
    { id: 4, name: "Sakib", email: "sakib@gmail.com" },
  ];

  const user = users.find((user) => user.id === Number(id));

  const [name, setName] = useState(user?.name || "");
  const [email, setEmail] = useState(user?.email || "");

  const handleSubmit = (e) => {
    e.preventDefault();

    const updatedUser = {
      id: Number(id),
      name: name,
      email: email,
    };

    console.log(updatedUser);

    alert("User updated successfully!");
  };

  if (!user) {
    return <h1 className="p-6 text-2xl">User Not Found!</h1>;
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
