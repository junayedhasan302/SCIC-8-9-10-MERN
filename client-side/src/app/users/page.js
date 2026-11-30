"use client";

import Link from "next/link";
import { useState } from "react";

export default function UsersPage() {
  const [users, setUsers] = useState([
    { id: 1, name: "Rahim", email: "rahim@gmail.com" },
    { id: 2, name: "Karim", email: "karim@gmail.com" },
    { id: 3, name: "Nusrat", email: "nusrat@gmail.com" },
    { id: 4, name: "Sakib", email: "sakib@gmail.com" },
  ]);

  const handleDelete = (id) => {
    const confirmDelete = confirm("Are you sure you want to delete this user?");

    if (confirmDelete) {
      const remainingUsers = users.filter((user) => user.id !== id);

      setUsers(remainingUsers);
    }
  };

  return (
    <main className="min-h-screen bg-gray-100 p-6">
      <h1 className="mb-2 text-3xl font-bold">All Users</h1>

      <p className="mb-6 text-gray-600">Manage all registered users.</p>

      <div className="mb-5 flex gap-4">
        <Link href="/" className="text-blue-600 underline">
          Dashboard
        </Link>

        <Link href="/users/add" className="text-blue-600 underline">
          Add New User
        </Link>
      </div>

      <div className="rounded bg-white p-5">
        <h2 className="mb-4 text-xl font-bold">User List ({users.length})</h2>

        {users.map((user) => (
          <div
            key={user.id}
            className="flex flex-wrap items-center justify-between gap-3 border-b py-4"
          >
            <div>
              <h3 className="font-semibold">{user.name}</h3>
              <p className="text-gray-500">{user.email}</p>
            </div>

            <div className="flex gap-4">
              <Link
                href={`/users/${user.id}`}
                className="text-blue-600 underline"
              >
                Details
              </Link>

              <Link
                href={`/users/edit/${user.id}`}
                className="text-green-600 underline"
              >
                Edit
              </Link>

              <button
                onClick={() => handleDelete(user.id)}
                className="text-red-600 underline"
              >
                Delete
              </button>
            </div>
          </div>
        ))}

        {users.length === 0 && (
          <p className="py-5 text-center text-gray-500">No users found.</p>
        )}
      </div>
    </main>
  );
}
