import { Link, NavLink } from "react-router-dom";
import { Jeepney } from "../jeepney/jeepney";

const PAGES = [
  { to: "/resume", label: "Resume" },
  { to: "/github", label: "GitHub" },
  { to: "/contact", label: "Contact" },
];

/** On every page except home, which has the road instead. */
export default function TopBar() {
  return (
    <header className="topbar">
      <div className="wrap">
        <Link to="/" className="topbar-home">
          <Jeepney />
          Jed Lordy Legaspo
        </Link>
        <nav aria-label="Pages">
          {PAGES.map(({ to, label }) => (
            <NavLink key={to} to={to}>
              {label}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  );
}
