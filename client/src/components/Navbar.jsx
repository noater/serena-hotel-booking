import {
  Link,
  NavLink,
  useNavigate,
  useLocation
} from "react-router-dom";

function Navbar() {
  const token = localStorage.getItem("token");
  const navigate = useNavigate();

  const location = useLocation();

const isHotelsSection =
  location.pathname.startsWith("/hotels") ||
  location.pathname.startsWith("/rooms") ||
  location.pathname.startsWith("/booking/");

  function handleLogout() {
    localStorage.removeItem("token");
    navigate("/");
  }

  return (
    <nav className="navbar">
      <Link to="/" className="navbar-brand">
        <span className="brand-name">SERENA</span>
        <span className="brand-subtitle">HOTELS & STAYS</span>
      </Link>

      <div className="navbar-links">
        <NavLink
  to="/"
  className={({ isActive }) => (isActive ? "nav-active" : "")}
>
  Home
</NavLink>

<NavLink
  to="/hotels"
  className={() => (isHotelsSection ? "nav-active" : "")}
>
  Hotels
</NavLink>

       {!token && (
  <>
    <NavLink
      to="/login"
      className={({ isActive }) => (isActive ? "nav-active" : "")}
    >
      Login
    </NavLink>

    <NavLink
      to="/register"
      className={({ isActive }) =>
        isActive ? "navbar-register nav-active" : "navbar-register"
      }
    >
      Register
    </NavLink>
  </>
)}

        {token && (
          <>
            <NavLink
  to="/my-bookings"
  className={({ isActive }) => (isActive ? "nav-active" : "")}
>
  My Bookings
</NavLink>

            <button className="navbar-logout" onClick={handleLogout}>
              Logout
            </button>
          </>
        )}
      </div>
    </nav>
  );
}

export default Navbar;