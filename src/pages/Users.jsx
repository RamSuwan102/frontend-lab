import { Link } from "react-router-dom";

export default function Users() {
  return (
    <div>
      <h1>Users Page</h1>

      <h3>Ram Sharma</h3>
      <Link to="/users/1">View Details</Link>

      <hr />

      <h3>Sita Thapa</h3>
      <Link to="/users/2">View Details</Link>

      <hr />

      <h3>Hari Poudel</h3>
      <Link to="/users/3">View Details</Link>
    </div>
  );
}