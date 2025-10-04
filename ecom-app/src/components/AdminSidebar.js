
import { useNavigate, Link } from "react-router-dom";
import "./Sidebar.css";

function AdminSidebar() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("Id");
    navigate("/");
  };

  return (
    <div className="uhive-sidebar">
      <div className="uhive-sidebar-header">
        <h4 className="uhive-sidebar-title">UHIVE</h4>
      </div>

      <ul className="uhive-sidebar-menu">
        <li>
          <Link to="/adminUserList">Users</Link>
        </li>
        <li>
          <Link to="/dash">Products</Link>
        </li>
        <li>
          <Link to="/AdminOrderView">Orders</Link>
        </li>

        <li>
          <Link to="/AdminCartView">Cart</Link>
        </li>
        <li>
          <button onClick={handleLogout} className="uhive-logout-btn">
            Logout
          </button>
        </li>
      </ul>
    </div>
  );
}

export default AdminSidebar;
