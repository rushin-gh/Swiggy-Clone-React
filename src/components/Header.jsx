import { APP_LOGO } from "../data/constants";

const Header = () => {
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
        </ul>
      </div>
    </div>
  );
};

export default Header;
