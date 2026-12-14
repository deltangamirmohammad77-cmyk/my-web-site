import { Link, NavLink } from "react-router-dom";
import Logo from "./Logo";

const links = [
  { to: "/", label: ["خانه", "Home"] },
  { to: "/about", label: ["درباره من", "About"] },
  { to: "/projects", label: ["پروژه‌ها", "Work"] },
  { to: "/skills", label: ["مهارت‌ها", "Skills"] },
  { to: "/contact", label: ["تماس", "Contact"] },
];

function Navbar({ t, fa, setFa, dark, setDark }) {
  return (
    <nav className="glass">
      <Link className="logo" to="/"><Logo /></Link>
      <div className="links">
        {links.map((link) => (
          <NavLink key={link.to} to={link.to} end>{t(link.label)}</NavLink>
        ))}
      </div>
      <div className="seg" dir="ltr">
        <button aria-pressed={fa} onClick={() => setFa(true)}>FA</button>
        <button aria-pressed={!fa} onClick={() => setFa(false)}>EN</button>
      </div>
      <button aria-label={t(["تغییر تم", "Toggle theme"])} onClick={() => setDark(!dark)}>
        {dark ? "☀️" : "🌙"}
      </button>
    </nav>
  );
}

export default Navbar;
