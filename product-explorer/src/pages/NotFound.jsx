import { Link, useLocation } from "react-router-dom";

export default function NotFound() {
  const location = useLocation();

  return (
    <div className="notfound">
      <div>
        <div className="notfound-code">404</div>
        <h1>Page Not Found</h1>
        <p>
          The page you are looking for does not exist.
          <br />
          No route matches <code>{location.pathname}</code>.
        </p>
        <Link to="/" className="btn btn-primary">
          Back to Home
        </Link>
      </div>
    </div>
  );
}
