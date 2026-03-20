import { Outlet, Link, useNavigate } from "react-router-dom";
import { logout } from "../auth";

export default function DashboardLayout() {
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div>
      <h1>Dashboard</h1>

      <nav>
        <Link to="profile">Profile</Link> |{" "}
        <Link to="settings">Settings</Link> |{" "}
        <Link to="stats">Stats</Link>
      </nav>

      <button onClick={handleLogout}>Logout</button>

      <Outlet />
    </div>
  );
}
