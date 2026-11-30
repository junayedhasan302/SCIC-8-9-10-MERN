"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useSession } from "@/lib/auth-client";

export default function UsersPage() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  const { data: session } = useSession();

  // ======== GET ALL USERS ========
  useEffect(() => {
    fetch("http://localhost:5000/dashboard-users")
      .then((res) => {
        if (!res.ok) {
          throw new Error("Failed to fetch users");
        }

        return res.json();
      })
      .then((data) => {
        setUsers(data);
      })
      .catch((error) => {
        console.log("Error:", error);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  // ======== CHECK CURRENT USER ========
  const isMyAccount = (user) => {
    if (!session?.user || user.source !== "auth") {
      return false;
    }

    return (
      user.id === session.user.id ||
      user.email?.toLowerCase() === session.user.email?.toLowerCase()
    );
  };

  // ======== DELETE USER ========
  const handleDelete = async (id) => {
    const confirmDelete = confirm("Are you sure you want to delete this user?");

    if (confirmDelete) {
      try {
        const res = await fetch(`http://localhost:5000/users/${id}`, {
          method: "DELETE",
        });

        const data = await res.json();

        if (res.ok) {
          const remainingUsers = users.filter((user) => user.id !== id);

          setUsers(remainingUsers);
          alert(data.message);
        } else {
          alert(data.message);
        }
      } catch (error) {
        console.log("Delete Error:", error);
        alert("Something went wrong. Please try again.");
      }
    }
  };

  return (
    <main className="min-h-screen bg-gray-100 p-5 md:p-10">
      <div className="mx-auto max-w-6xl">
        {/* Header */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="mb-2 text-sm font-semibold text-blue-600">
              USER MANAGEMENT SYSTEM
            </p>

            <h1 className="text-3xl font-bold text-gray-900">All Users</h1>

            <p className="mt-2 text-gray-500">
              Manage all registered users from here.
            </p>
          </div>

          <Link
            href="/users/add"
            className="rounded-lg bg-blue-600 px-5 py-3 font-medium text-white transition hover:bg-blue-700"
          >
            + Add New User
          </Link>
        </div>

        {/* Navigation */}
        <div className="mb-6 flex gap-5">
          <Link
            href="/"
            className="text-sm font-medium text-gray-600 hover:text-blue-600"
          >
            ← Dashboard
          </Link>
        </div>

        {/* User List Card */}
        <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
          {/* Card Header */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gray-200 p-6">
            <div>
              <h2 className="text-xl font-bold text-gray-900">User List</h2>

              <p className="mt-1 text-sm text-gray-500">All registered users</p>
            </div>

            <span className="rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-700">
              Total: {users.length}
            </span>
          </div>

          {/* Users */}
          <div className="p-6">
            {loading ? (
              <p className="py-10 text-center text-gray-500">
                Loading users...
              </p>
            ) : users.length === 0 ? (
              <div className="py-12 text-center">
                <p className="text-lg font-semibold text-gray-700">
                  No users found
                </p>

                <p className="mt-2 text-sm text-gray-500">
                  Add a new user to get started.
                </p>
              </div>
            ) : (
              <div className="space-y-3">
                {users.map((user) => (
                  <div
                    key={`${user.source}-${user.id}`}
                    className="flex flex-wrap items-center justify-between gap-4 rounded-lg border border-gray-200 p-4 transition hover:border-blue-200 hover:bg-gray-50"
                  >
                    {/* User Info */}
                    <div className="flex items-center gap-3">
                      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-100 text-lg font-bold text-blue-600">
                        {user.name?.charAt(0).toUpperCase() || "U"}
                      </div>

                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="font-semibold text-gray-900">
                            {user.name}
                          </h3>

                          {isMyAccount(user) && (
                            <span className="rounded-full bg-green-100 px-2.5 py-1 text-xs font-semibold text-green-700">
                              My Account
                            </span>
                          )}
                        </div>

                        <p className="text-sm text-gray-500">{user.email}</p>

                        {user.source === "auth" && (
                          <p className="mt-1 text-xs text-gray-400">
                            Registered Account
                          </p>
                        )}
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="flex flex-wrap items-center gap-2">
                      {user.source === "legacy" ? (
                        <>
                          <Link
                            href={`/users/${user.id}`}
                            className="rounded-md bg-blue-50 px-3 py-2 text-sm font-medium text-blue-600 transition hover:bg-blue-100"
                          >
                            Details
                          </Link>

                          <Link
                            href={`/users/edit/${user.id}`}
                            className="rounded-md bg-green-50 px-3 py-2 text-sm font-medium text-green-600 transition hover:bg-green-100"
                          >
                            Edit
                          </Link>

                          <button
                            onClick={() => handleDelete(user.id)}
                            className="rounded-md bg-red-50 px-3 py-2 text-sm font-medium text-red-600 transition hover:bg-red-100"
                          >
                            Delete
                          </button>
                        </>
                      ) : (
                        <span className="rounded-md bg-gray-100 px-3 py-2 text-sm text-gray-500">
                          Auth Account
                        </span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Footer */}
        <p className="mt-8 text-center text-sm text-gray-400">
          User Management System · Built with Next.js, Express & MongoDB
        </p>
      </div>
    </main>
  );
}
