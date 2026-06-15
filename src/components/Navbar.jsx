import { FaSistrix, FaRegUser } from "react-icons/fa6";
import { Link } from "react-router-dom";

const NavBar = () => {
  return (
    <header className="px-4 absolute top-4 w-full left-1/2 -translate-x-1/2 z-50">
      <div className="navbar bg-surface w-full flex justify-between items-center py-1.5 px-3 rounded-full">
        <div className="ml-2">
          <Link className="font-heading text-4xl" to="/">
            Drivora
          </Link>
        </div>
        <nav className="hidden lg:block">
          <ul className="flex gap-x-8 font-medium">
            <li>
              <Link to="/">Home</Link>
            </li>
            <li>
              <Link to="/services">Services</Link>
            </li>
            <li>
              <Link to="/fleet">Fleet</Link>
            </li>
            <li>
              <Link to="/faq">FAQ</Link>
            </li>
            <li>
              <Link to="/contact">Contact</Link>
            </li>
          </ul>
        </nav>

        <div className="flex gap-x-4">
          <div className="hidden md:flex items-center bg-elevated border border-elevated-border focus-within:border-elevated-focus gap-x-3 rounded-full px-5">
            <FaSistrix size={20} />
            <input className="font-body w-40 focus:outline-none focus:ring-0 focus:border-transparent" type="text" placeholder="Search" />
          </div>
          <div className="bg-text w-10 h-10 rounded-full flex justify-center items-center">
            <FaRegUser size={18} className="text-background" />
          </div>
        </div>
      </div>
    </header>
  );
};

export default NavBar;
