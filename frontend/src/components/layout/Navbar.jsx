// Navbar: links til Dashboard, Hold, Medlemmer, Trænere, Træninger
import { useState } from "react";
import { NavLink } from "react-router";

const groups = [
  {
    title: "Hold",
    links: [
      { to: "/teams", label: "Alle hold" },
      { to: "/teams/create", label: "Opret hold" },
    ],
  },
  {
    title: "Medlemmer",
    links: [
      { to: "/members", label: "Alle medlemmer" },
      { to: "/members/create", label: "Opret medlem" },
    ],
  },
  {
    title: "Trænere",
    links: [
      { to: "/coaches", label: "Alle trænere" },
      { to: "/coaches/create", label: "Opret træner" },
    ],
  },
  {
    title: "Træninger",
    links: [
      { to: "/trainings", label: "Alle træninger" },
      { to: "/trainings/create", label: "Opret træning" },
    ],
  },
];

function Navbar() {
  const [openMenu, setOpenMenu] = useState(null);

  function toggle(title) {
    setOpenMenu(openMenu === title ? null : title);
  }

  return (
    <nav>
      <NavLink to="/" end>Dashboard</NavLink>

      {groups.map(group => (
        <div key={group.title}>
          <button onClick={() => toggle(group.title)}>{group.title}</button>

          {openMenu === group.title && (
            <div className="dropdown-menu">
              {group.links.map(link => (
                <NavLink key={link.to} to={link.to} end>{link.label}</NavLink>
              ))}
            </div>
          )}
        </div>
      ))}
    </nav>
  );
}

export default Navbar;