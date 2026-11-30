"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

export default function UserDetails({ params }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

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
    return <h1 className="p-6 text-2xl">Loading User...</h1>;
  }

  if (!user) {
    return <h1 className="p-6 text-2xl">User Not Found!</h1>;
  }

  return (
    <main className="min-h-screen bg-gray-100 p-6">
      <h1 className="mb-6 text-3xl font-bold">User Details</h1>

      <div className="max-w-md rounded bg-white p-6">
        <h2 className="mb-4 text-xl font-bold">{user.name}</h2>

        <p className="mb-2">
          <strong>ID:</strong> {user._id}
        </p>

        <p className="mb-2">
          <strong>Email:</strong> {user.email}
        </p>

        <Link href="/users" className="text-blue-600 underline">
          Back to Users
        </Link>
      </div>
    </main>
  );
}
