// Navbar: links til Dashboard, Medlemmer, Hold, Træninger
import { NavLink } from "react-router";

function Navbar() {
  return (
    <nav>
      <NavLink to="/" end>Dashboard</NavLink>
      <NavLink to="/teams" end>Hold</NavLink>
      <NavLink to="/members" end>Medlemmer</NavLink>
      <NavLink to="/trainings" end>Træninger</NavLink>
    </nav>
  );
}

export default Navbar;