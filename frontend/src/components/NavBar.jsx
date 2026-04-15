import { NavLink } from "react-router-dom";

const navItems = [
  { to: "/", label: "Dashboard", end: true },
  { to: "/students/add", label: "Add Student", end: true },
  { to: "/students", label: "View Students", end: true },
  { to: "/faculty/add", label: "Add Faculty", end: true },
  { to: "/assign-course", label: "Assign Course", end: true },
  { to: "/progress", label: "Progress Reports", end: true }
];

function NavBar() {
  return (
    <nav className="main-nav">
      {navItems.map((item) => (
        <NavLink
          key={item.to}
          to={item.to}
          end={item.end}
          className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}
        >
          {item.label}
        </NavLink>
      ))}
    </nav>
  );
}

export default NavBar;
