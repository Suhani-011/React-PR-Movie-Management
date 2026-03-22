import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="bg-zinc-950 text-white px-10 py-4 flex justify-between items-center shadow-lg border-b border-purple-800">

      <h1 className="text-2xl font-bold text-purple-500 tracking-wider">
        <Link to={'/'}>MovieFlix</Link>
      </h1>

      <div className="flex gap-6">
        <Link to="/" className="hover:text-purple-400">Home</Link>
        <Link to="/dashboard" className="hover:text-purple-400">Dashboard</Link>
        <Link to="/login" className="hover:text-purple-400">Login</Link>
      </div>

    </nav>
  );
};

export default Navbar;