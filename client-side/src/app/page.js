
import Link from "next/link";

const users = [
  { id: 1, name: "Rahim", email: "rahim@gmail.com" },
  { id: 2, name: "Karim", email: "karim@gmail.com" },
  { id: 3, name: "Nusrat", email: "nusrat@gmail.com" },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-100 p-6">

      <h1 className="mb-2 text-3xl font-bold">
        User Management Dashboard
      </h1>

      <p className="mb-6 text-gray-600">
        Manage your users from here.
      </p>

      {/* Statistics */}
      <div className="mb-6 flex gap-4">
        <div className="rounded bg-white p-5">
          <h2>Total Users</h2>
          <p className="text-2xl font-bold">{users.length}</p>
        </div>

        <div className="rounded bg-white p-5">
          <h2>Active Users</h2>
          <p className="text-2xl font-bold">2</p>
        </div>
      </div>

      {/* Users List */}
      <div className="rounded bg-white p-5">

        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-xl font-bold">Recent Users</h2>

          <Link
            href="/users"
            className="text-blue-600 underline"
          >
            View All Users
          </Link>
        </div>

        {users.map((user) => (
          <div
            key={user.id}
            className="border-b py-3"
          >
            <h3 className="font-semibold">{user.name}</h3>
            <p className="text-gray-500">{user.email}</p>
          </div>
        ))}

      </div>

    </main>
  );
}
