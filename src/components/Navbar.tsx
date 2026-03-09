import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
      <div className="container">

        <Link className="navbar-brand" to={""}><b>Campus Support Portal</b></Link>

        <div>
          <Link className="btn btn-outline-light m-1" to="/">Home</Link>
          <Link className="btn btn-outline-light m-1" to="/about">About</Link>
          <Link className="btn btn-outline-light m-1" to="/services">Services</Link>
          <Link className="btn btn-outline-light m-1" to="/contact">Contact</Link>
        </div>

      </div>
    </nav>
  );
}

export default Navbar;