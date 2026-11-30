"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

export default function UsersPage() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  // ======== GET USERS ========
  useEffect(() => {
    fetch("http://localhost:5000/users")
      .then((res) => res.json())
      .then((data) => {
        setUsers(data);
        setLoading(false);
      })
      .catch((error) => {
        console.log("Error:", error);
        setLoading(false);
      });
  }, []);

  // ======== DELETE USER ========
  const handleDelete = async (id) => {
    const confirmDelete = confirm("Are you sure you want to delete this user?");

    if (confirmDelete) {
      const res = await fetch(`http://localhost:5000/users/${id}`, {
        method: "DELETE",
      });

      const data = await res.json();

      if (res.ok) {
        const remainingUsers = users.filter((user) => user._id !== id);
        setUsers(remainingUsers);
        alert(data.message);
      } else {
        alert(data.message);
      }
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

        {loading ? (
          <p className="py-5 text-center">Loading users...</p>
        ) : (
          <>
            {users.map((user) => (
              <div
                key={user._id}
                className="flex flex-wrap items-center justify-between gap-3 border-b py-4"
              >
                <div>
                  <h3 className="font-semibold">{user.name}</h3>
                  <p className="text-gray-500">{user.email}</p>
                </div>

                <div className="flex gap-4">
                  <Link
                    href={`/users/${user._id}`}
                    className="text-blue-600 underline"
                  >
                    Details
                  </Link>

                  <Link
                    href={`/users/edit/${user._id}`}
                    className="text-green-600 underline"
                  >
                    Edit
                  </Link>

                  <button
                    onClick={() => handleDelete(user._id)}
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
          </>
        )}
      </div>
    </main>
  );
}
