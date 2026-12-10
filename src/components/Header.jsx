import { APP_LOGO } from "../data/constants";
import { useState } from "react";
import { Link, NavLink } from "react-router";

const navLinkClass = ({ isActive }) =>
  `rounded-md px-3 py-2 text-base font-medium transition-colors ${
    isActive ? "text-brand" : "text-gray-700 hover:text-brand"
  }`;

const Header = (props) => {
  const [btnName, setBtnName] = useState("Login");

  return (
    <header className="sticky top-0 z-10 bg-white shadow-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3">
        <Link to="/" className="flex items-center gap-2">
          <img className="h-12 w-auto" src={APP_LOGO} alt="swiggy-logo" />
          <span className="text-2xl font-extrabold tracking-tight text-brand">
            Swiggy
          </span>
        </Link>

        <nav>
          <ul className="flex items-center gap-1">
            <li>
              <NavLink to="/" end className={navLinkClass}>
                Home
              </NavLink>
            </li>
            <li>
              <NavLink to="/about" className={navLinkClass}>
                About us
              </NavLink>
            </li>
            <li>
              <NavLink to="/contact" className={navLinkClass}>
                Contact
              </NavLink>
            </li>
            <li>
              <NavLink to="/grocery" className={navLinkClass}>
                Grocery
              </NavLink>
            </li>
            <li className="ml-2">
              <button
                type="button"
                className="rounded-lg bg-brand px-5 py-2 font-semibold text-white transition-colors hover:bg-brand-dark"
                onClick={() => {
                  setBtnName(btnName == "Login" ? "Logout" : "Login");
                  console.log(btnName);
                }}
              >
                {btnName}
              </button>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Header;
