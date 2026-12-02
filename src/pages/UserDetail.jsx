import { useParams, Link } from "react-router-dom";

export default function UserDetail() {
  const { id } = useParams();

  return (
    <div>
      <h1>User Detail Page</h1>

      <h2>User ID: {id}</h2>

      <Link to="/users">Back to Users</Link>
    </div>
  );
}