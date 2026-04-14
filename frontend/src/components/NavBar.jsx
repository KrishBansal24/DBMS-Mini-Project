import { NavLink } from "react-router-dom";

const navItems = [
  { to: "/", label: "Dashboard" },
  { to: "/students/add", label: "Add Student" },
  { to: "/students", label: "View Students" },
  { to: "/faculty/add", label: "Add Faculty" },
  { to: "/assign-course", label: "Assign Course" },
  { to: "/progress", label: "Progress Reports" }
];

function NavBar() {
  return (
    <nav className="main-nav">
      {navItems.map((item) => (
        <NavLink
          key={item.to}
          to={item.to}
          className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}
        >
          {item.label}
        </NavLink>
      ))}
    </nav>
  );
}

export default NavBar;
