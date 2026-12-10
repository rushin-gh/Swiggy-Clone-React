import { APP_LOGO } from "../data/constants";
import { useState } from "react";
import { Link } from "react-router";

const Header = (props) => {
  const [btnName, setBtnName] = useState("Login");

  return (
    <div id="header" className="body-components">
      <div id="logo-container">
        <img id="logo" src={APP_LOGO} alt="swiggy-logo" width="100px" />
      </div>

      <div id="navbar">
        <ul>
          <li>
            <Link to="/">Home</Link>
          </li>
          <li>
            <Link to="/about">About us</Link>
          </li>
          <li>
            <Link to="/contact">Contact</Link>
          </li>
          <li>
            <Link to="/grocery">Grocery</Link>
          </li>
          <li>
            <button
              type="sumbit"
              onClick={() => {
                setBtnName(btnName == "Login" ? "Logout" : "Login");
                console.log(btnName);
              }}
            >
              {btnName}
            </button>
          </li>
        </ul>
      </div>
    </div>
  );
};

export default Header;
