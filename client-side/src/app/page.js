"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useSession, signOut } from "@/lib/auth-client";

export default function Home() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  const { data: session, isPending } = useSession();

  // ======== GET ALL DASHBOARD USERS ========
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

  // ======== LOGOUT ========
  const handleLogout = async () => {
    await signOut();
    window.location.href = "/login";
  };

  // ======== RECENT USERS ========
  const recentUsers = [...users]
    .sort((a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0))
    .slice(0, 5);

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

  return (
    <main className="min-h-screen bg-gray-100 p-6 md:p-10">
      <div className="mx-auto max-w-6xl">
        {/* Header */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="mb-2 text-sm font-medium text-blue-600">
              USER MANAGEMENT SYSTEM
            </p>

            <h1 className="text-3xl font-bold text-gray-900 md:text-4xl">
              Dashboard
            </h1>

            <p className="mt-2 text-gray-500">
              Welcome back! Manage your users from here.
            </p>
          </div>

          {session?.user && (
            <button
              onClick={handleLogout}
              className="rounded-lg bg-red-600 px-5 py-3 font-medium text-white transition hover:bg-red-700"
            >
              Logout
            </button>
          )}
        </div>

        {/* My Account */}
        <div className="mb-8 rounded-xl border border-blue-200 bg-white p-6 shadow-sm">
          <h2 className="mb-4 text-xl font-bold text-gray-900">My Account</h2>

          {isPending ? (
            <p className="text-gray-500">Checking login session...</p>
          ) : session?.user ? (
            <div className="flex flex-wrap items-center gap-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-blue-100 text-xl font-bold text-blue-600">
                {session.user.name?.charAt(0).toUpperCase()}
              </div>

              <div>
                <h3 className="text-lg font-semibold text-gray-900">
                  {session.user.name}
                </h3>

                <p className="text-sm text-gray-500">{session.user.email}</p>

                <p className="mt-1 text-xs font-medium text-green-600">
                  ● Logged In
                </p>
              </div>
            </div>
          ) : (
            <div>
              <p className="mb-3 text-gray-500">You are not logged in.</p>

              <Link
                href="/login"
                className="font-medium text-blue-600 hover:underline"
              >
                Login to your account →
              </Link>
            </div>
          )}
        </div>

        {/* Statistics */}
        <div className="mb-8 grid gap-5 sm:grid-cols-2">
          <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
            <div className="mb-4 flex items-center justify-between">
              <p className="font-medium text-gray-500">Total Users</p>

              <div className="rounded-lg bg-blue-100 p-3 text-blue-600">
                <span className="text-xl">👥</span>
              </div>
            </div>

            <h2 className="text-3xl font-bold text-gray-900">
              {loading ? "..." : users.length}
            </h2>

            <p className="mt-2 text-sm text-gray-500">
              All registered and CRUD users
            </p>
          </div>

          <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
            <div className="mb-4 flex items-center justify-between">
              <p className="font-medium text-gray-500">Recent Users</p>

              <div className="rounded-lg bg-green-100 p-3 text-green-600">
                <span className="text-xl">📈</span>
              </div>
            </div>

            <h2 className="text-3xl font-bold text-gray-900">
              {loading ? "..." : recentUsers.length}
            </h2>

            <p className="mt-2 text-sm text-gray-500">Showing latest 5 users</p>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="mb-8 rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
          <h2 className="mb-4 text-xl font-bold text-gray-900">
            Quick Actions
          </h2>

          <div className="flex flex-wrap gap-3">
            <Link
              href="/users/add"
              className="rounded-lg bg-blue-600 px-5 py-3 font-medium text-white transition hover:bg-blue-700"
            >
              + Add New User
            </Link>

            <Link
              href="/users"
              className="rounded-lg border border-gray-300 px-5 py-3 font-medium text-gray-700 transition hover:bg-gray-100"
            >
              View All Users →
            </Link>
          </div>
        </div>

        {/* Recent Users */}
        <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-xl font-bold text-gray-900">Recent Users</h2>

              <p className="mt-1 text-sm text-gray-500">
                All registered users, including your account
              </p>
            </div>

            <Link
              href="/users"
              className="text-sm font-medium text-blue-600 hover:underline"
            >
              View All Users →
            </Link>
          </div>

          {loading ? (
            <p className="py-8 text-center text-gray-500">Loading users...</p>
          ) : users.length === 0 ? (
            <p className="py-8 text-center text-gray-500">No users found.</p>
          ) : (
            <div>
              {recentUsers.map((user) => (
                <div
                  key={`${user.source}-${user.id}`}
                  className="flex flex-wrap items-center justify-between gap-3 border-b border-gray-100 py-4 last:border-0"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-100 font-bold text-blue-600">
                      {user.name?.charAt(0).toUpperCase()}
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
                    </div>
                  </div>

                  {user.source === "legacy" ? (
                    <Link
                      href={`/users/${user.id}`}
                      className="text-sm font-medium text-blue-600 hover:underline"
                    >
                      View Details →
                    </Link>
                  ) : (
                    <span className="text-xs text-gray-400">
                      Registered Account
                    </span>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        <p className="mt-8 text-center text-sm text-gray-400">
          User Management System · Built with Next.js, Express & MongoDB
        </p>
      </div>
    </main>
  );
}
