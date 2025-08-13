import { Link } from "react-router-dom";
function Navbar() {

  return (
  <div className="navbar">
    <h3>shopping</h3>
    <ul>
      <li><Link to="/" >home</Link></li>
      <li><Link to="/Addtocard">Addtocart</Link></li>
      <li><Link to="/Sighup">SIGNUP</Link></li>
    </ul>
  </div>
 );
}

export default Navbar;

