import { use } from "react";
import { APP_LOGO } from "../data/constants";
import { useState } from "react";

const Header = () => {
  const [btnName, setBtnName] = useState("Login");

  return (
    <div id="header" className="body-components">
      <div id="logo-container">
        <img id="logo" src={APP_LOGO} alt="swiggy-logo" width="100px" />
      </div>

      <div id="navbar">
        <ul>
          <li>Home</li>
          <li>About us</li>
          <li>Contact</li>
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
