import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="bg-blue-600 text-white p-4">
      <div className="container mx-auto flex justify-between items-center">
        <Link to="/" className="text-xl font-bold" aria-label="Home">News Aggregator</Link>
        <div className="flex items-center gap-2">
          {/* TODO: Show user avatar and greeting if logged in */}
          <Link to="/login" className="px-4" aria-label="Login">Login</Link>
          <Link to="/signup" className="px-4" aria-label="Sign Up">Sign Up</Link>
          <Link to="/dashboard" className="px-4" aria-label="Dashboard">Dashboard</Link>
          <Link to="/preferences" className="px-4" aria-label="Preferences">Preferences</Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
