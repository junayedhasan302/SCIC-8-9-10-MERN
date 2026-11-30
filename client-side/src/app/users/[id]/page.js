import Link from "next/link";

const users = [
  { id: 1, name: "Rahim", email: "rahim@gmail.com", role: "User" },
  { id: 2, name: "Karim", email: "karim@gmail.com", role: "Admin" },
  { id: 3, name: "Nusrat", email: "nusrat@gmail.com", role: "User" },
  { id: 4, name: "Sakib", email: "sakib@gmail.com", role: "User" },
];

export default async function UserDetails({ params }) {
  const { id } = await params;

  const user = users.find((user) => user.id === Number(id));

  if (!user) {
    return <h1 className="p-6 text-2xl">User Not Found!</h1>;
  }

  return (
    <main className="min-h-screen bg-gray-100 p-6">
      <h1 className="mb-6 text-3xl font-bold">User Details</h1>

      <div className="max-w-md rounded bg-white p-6">
        <h2 className="mb-4 text-xl font-bold">{user.name}</h2>

        <p className="mb-2">
          <strong>ID:</strong> {user.id}
        </p>

        <p className="mb-2">
          <strong>Email:</strong> {user.email}
        </p>

        <p className="mb-5">
          <strong>Role:</strong> {user.role}
        </p>

        <Link href="/users" className="text-blue-600 underline">
          Back to Users
        </Link>
      </div>
    </main>
  );
}
