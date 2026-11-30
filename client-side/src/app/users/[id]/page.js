"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

export default function UserDetails({ params }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // ======== GET USER ========
  useEffect(() => {
    async function loadUser() {
      try {
        const { id } = await params;
        const res = await fetch(`http://localhost:5000/users/${id}`);

        if (!res.ok) {
          setUser(null);
          return;
        }

        const data = await res.json();
        setUser(data);
      } catch (error) {
        console.log("Error:", error);
        setUser(null);
      } finally {
        setLoading(false);
      }
    }

    loadUser();
  }, [params]);

  if (loading) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-gray-100">
        <p className="text-lg font-medium text-gray-500">Loading User...</p>
      </main>
    );
  }

  if (!user) {
    return (
      <main className="flex min-h-screen flex-col items-center justify-center bg-gray-100 p-6">
        <h1 className="text-2xl font-bold text-gray-800">User Not Found!</h1>

        <Link
          href="/users"
          className="mt-5 rounded-lg bg-blue-600 px-5 py-3 text-white hover:bg-blue-700"
        >
          Back to Users
        </Link>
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

          <h1 className="text-3xl font-bold text-gray-900">User Details</h1>

          <p className="mt-2 text-gray-500">
            View information about this user.
          </p>
        </div>

        {/* User Card */}
        <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
          {/* Profile Header */}
          <div className="bg-blue-600 px-6 py-10 text-center">
            <div className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-white text-3xl font-bold text-blue-600">
              {user.name.charAt(0).toUpperCase()}
            </div>

            <h2 className="text-2xl font-bold text-white">{user.name}</h2>

            <p className="mt-1 text-blue-100">Registered User</p>
          </div>

          {/* User Information */}
          <div className="p-6 md:p-8">
            <h3 className="mb-5 text-lg font-bold text-gray-900">
              Personal Information
            </h3>

            <div className="space-y-4">
              <div className="rounded-lg bg-gray-50 p-4">
                <p className="mb-1 text-sm text-gray-500">Full Name</p>
                <p className="font-semibold text-gray-900">{user.name}</p>
              </div>

              <div className="rounded-lg bg-gray-50 p-4">
                <p className="mb-1 text-sm text-gray-500">Email Address</p>
                <p className="break-all font-semibold text-gray-900">
                  {user.email}
                </p>
              </div>

              <div className="rounded-lg bg-gray-50 p-4">
                <p className="mb-1 text-sm text-gray-500">User ID</p>
                <p className="break-all font-mono text-sm text-gray-700">
                  {user._id}
                </p>
              </div>
            </div>

            {/* Buttons */}
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/users"
                className="rounded-lg border border-gray-300 px-5 py-3 font-medium text-gray-700 transition hover:bg-gray-100"
              >
                ← Back to Users
              </Link>

              <Link
                href={`/users/edit/${user._id}`}
                className="rounded-lg bg-blue-600 px-5 py-3 font-medium text-white transition hover:bg-blue-700"
              >
                Edit User
              </Link>
            </div>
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
