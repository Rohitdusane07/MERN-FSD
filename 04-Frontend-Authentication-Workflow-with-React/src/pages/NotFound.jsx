import { Link } from "react-router";

export default function NotFound() {
  return (
    <div className="auth-container">
      <div className="auth-card">
        <h1>404 - Page Not Found</h1>
        <p>The page you are looking for does not exist.</p>
        <p>
          <Link to="/">Go Home</Link>
        </p>
      </div>
    </div>
  );
}
