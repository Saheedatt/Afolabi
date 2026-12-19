import { Link, NavLink } from "react-router";
import { Hand } from "./Hand";

// Physio isn't in the menu: the site leads with marketing. The Physio page is reached from About
// ("I'm also a physiotherapist") and from HerPhysio on the Community role page.
const LINKS = [
  { to: "/work", label: "Work" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
];

/** Handwritten name and the menu. Used on every page. */
export function TopBar() {
  return (
    <header className="topbar">
      <Link to="/" className="topbar-logo" aria-label="Saheedat Afolabi, home">
        <Hand word="name" />
      </Link>
      <div className="topbar-right">
        <nav className="topbar-nav" aria-label="Main">
          <ul>
            {LINKS.map((l) => (
              <li key={l.to}>
                <NavLink to={l.to}>{l.label}</NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
