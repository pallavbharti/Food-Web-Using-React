import { NavLink } from "react-router-dom";
import SearchIcon from "@mui/icons-material/Search";
import { useState } from "react";   // <-- ADD THIS

const Header = ({ cartItems }) => {
  const [darkMode, setDarkMode] = useState(false);

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
    document.body.classList.toggle("dark-mode");
  };

  return (
    <div className="header">
      {/* BEM */}
      <div className="header__logo-container">
        <NavLink to={"/"}>
          <img className="header__logo" src="/images/image.png" alt="a" />
        </NavLink>
      </div>

      <div className="header__nav">
        <ul>
          <li>
            <NavLink to={"/"}>Home</NavLink>
          </li>
          <li>
            <NavLink to={"/help"}>Help</NavLink>
          </li>
          <li>
            <NavLink to={"/search"}>
              Search <SearchIcon />
            </NavLink>
          </li>
          <li>
            <NavLink to={"/cart"}>
              Cart{" "}
              {cartItems.length >= 1 && (
                <span className="cartItemCount">{cartItems.length}</span>
              )}
            </NavLink>
          </li>

          {/* DARK MODE BUTTON ADDED HERE */}
          <li>
            <button onClick={toggleDarkMode} className="dark-btn">
              {darkMode ? "Light Mode" : "Dark Mode"}
            </button>
          </li>
        </ul>
      </div>
    </div>
  );
};

export default Header;
