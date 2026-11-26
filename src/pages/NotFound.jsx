import { Link } from "react-router-dom";
import { AlertTriangle } from "lucide-react";

function NotFound() {
  return (
    <div className="not-found">

      <h1>404</h1>

      <AlertTriangle size={55} />

      <h2>Oops! Page Not Found</h2>

      <p>
        Sorry, the page you are looking for
        does not exist or has been moved.
      </p>

      <Link to="/" className="home-btn">
        Go Back Home
      </Link>

    </div>
  );
}

export default NotFound;