import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="bg-blue-600 text-white p-4">
      <div className="container mx-auto flex justify-between items-center">
        <Link to="/" className="text-xl font-bold">News Aggregator</Link>
        <div>
          <Link to="/login" className="px-4">Login</Link>
          <Link to="/signup" className="px-4">Sign Up</Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
