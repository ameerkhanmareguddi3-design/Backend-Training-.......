import { Link } from "react-router-dom";
import "./Navbar.css";

function Navbar() {

  return (

    <div className="navbar">

      {/* LEFT SIDE LOGO TEXT */}
      <h1 className="logo">
        My  Shop
      </h1>

      {/* RIGHT SIDE LINKS */}
      <div className="nav-links">


        <Link to="/signin">Signup</Link>

        <Link to="/login">Login</Link>

        <Link to="/products">Products</Link>

        <Link to="/cart">Cart</Link>

        

        

        

      </div>

    </div>
  );
}

export default Navbar;