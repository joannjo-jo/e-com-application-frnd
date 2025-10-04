import React, { useEffect, useState } from "react";
import axios from "axios";
import AdminSidebar from "./AdminSidebar";
import "./AdminUserList.css";

function AdminUserList() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchUsers = () => {
    setLoading(true);
    axios
      .get("http://127.0.0.1:8008/route/getallusers")
      .then((res) => {
        setUsers(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching users:", err);
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  return (
    <div className="aul-layout">
      <AdminSidebar />

      <div className="aul-main-content">
        <div className="aul-card">
          <h2 className="aul-title">User Management</h2>

          {loading ? (
            <p className="aul-loading-msg">Loading users...</p>
          ) : users.length === 0 ? (
            <p className="aul-empty-msg">No users found.</p>
          ) : (
            <div className="aul-table-container">
              <table className="aul-table">
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Phone</th>
                    <th>Address</th>
                  </tr>
                </thead>
                <tbody>
                  {users.map((user) => (
                    <tr key={user._id}>
                      <td>{user.name}</td>
                      <td>{user.email}</td>
                      <td>{user.phone}</td>
                      <td>
                        {user.street}, {user.city}, {user.state},{" "}
                        {user.postalCode}, {user.country}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default AdminUserList;
