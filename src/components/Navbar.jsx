import { Link, NavLink } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="bg-blue-600 text-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
        <Link to="/" className="text-2xl font-bold">
          Uni CRUD App
        </Link>

        <div className="flex gap-4">
          <NavLink to="/" className="hover:text-yellow-300">
            Home
          </NavLink>

          <NavLink to="/create" className="hover:text-yellow-300">
            Create
          </NavLink>

          <NavLink to="/items" className="hover:text-yellow-300">
            Items
          </NavLink>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;