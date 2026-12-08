
import { Link } from "react-router-dom";

const users = [
  { id: 1, name: "Ram Sharma", role: "Student" },
  { id: 2, name: "Sita Thapa", role: "Student" },
  { id: 3, name: "Hari Poudel", role: "Student" },
];

export default function Users() {
  return (
    <div className="space-y-6">

      <div>
        <h1 className="text-3xl font-bold text-fg">
          Users Page
        </h1>
        <p className="mt-2 text-muted">
          Explore our registered users.
        </p>
      </div>

      <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">

        {users.map((user) => (
          <li
            key={user.id}
            className="rounded-card border border-line bg-surface p-5 shadow-sm"
          >
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary text-xl font-bold text-primary-contrast">
              {user.name.charAt(0)}
            </div>

            <h2 className="text-xl font-semibold text-fg">
              {user.name}
            </h2>

            <p className="mt-1 text-sm text-muted">
              {user.role}
            </p>

            <Link
              to={`/users/${user.id}`}
              className="mt-4 inline-block font-medium text-primary hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              View Details →
            </Link>
          </li>
        ))}

      </ul>
    </div>
  );
}