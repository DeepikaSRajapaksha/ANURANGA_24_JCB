
import React from "react";
import { NavLink, useNavigate } from "react-router-dom";
import logo from '../../assets/logo.jpg'
import {
  FaTachometerAlt,
  FaUsers,
  FaTruckMoving,
  FaClipboardList,
  FaUserTie,
  FaMoneyBillWave,
  FaChartBar,
  FaCog,
  FaSignOutAlt,
  FaTimes,
  FaHardHat
} from "react-icons/fa";

import "./AdminSidebar.css";
import { logoutUser } from "../../services/authService";

function AdminSidebar({ isOpen, closeSidebar }) {
  const navigate = useNavigate();

  const menuItems = [
    {
      title: "Dashboard",
      path: "/dashboard",
      icon: <FaTachometerAlt />
    },
    {
      title: "User Management",
      path: "/dashboard/users",
      icon: <FaUsers />
    },
    {
      title: "Machinery",
      path: "/dashboard/machinery",
      icon: <FaTruckMoving />
    },
    {
      title: "Bookings",
      path: "/dashboard/bookings",
      icon: <FaClipboardList />
    },
    {
      title: "Customers",
      path: "/dashboard/customers",
      icon: <FaUserTie />
    },
    {
      title: "Payments",
      path: "/dashboard/payments",
      icon: <FaMoneyBillWave />
    },
    {
      title: "Reports",
      path: "/dashboard/reports",
      icon: <FaChartBar />
    },
    {
      title: "Settings",
      path: "/dashboard/settings",
      icon: <FaCog />
    }
  ];

  const handleLogout = async () => {
    try {
      await logoutUser();
    } catch (error) {
      console.error("Logout error:", error);
    } finally {
      navigate("/login", { replace: true });
    }
  };

  return (
    <>
      {isOpen && (
        <div
          className="admin-sidebar-overlay"
          onClick={closeSidebar}
        />
      )}

      <aside className={`admin-sidebar ${isOpen ? "open" : ""}`}>

        <div className="admin-sidebar-header">
          <div className="admin-logo">
            <div className="admin-logo-icon">
              <img src={logo} alt="JCB Rental Logo" />
            </div>

            <div>
              <h2>JCB RENTAL</h2>
              <span>ADMIN PANEL</span>
            </div>
          </div>

          <button
            className="admin-sidebar-close"
            onClick={closeSidebar}
            aria-label="Close sidebar"
          >
            <FaTimes />
          </button>
        </div>

        <div className="admin-sidebar-menu">
          <p className="admin-menu-heading">MAIN MENU</p>

          {menuItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === "/dashboard"}
              className={({ isActive }) =>
                `admin-menu-link ${isActive ? "active" : ""}`
              }
              onClick={closeSidebar}
            >
              <span className="admin-menu-icon">
                {item.icon}
              </span>

              <span>{item.title}</span>
            </NavLink>
          ))}
        </div>

        <div className="admin-sidebar-bottom">
          <div className="admin-sidebar-user">
            <div className="admin-user-avatar">A</div>

            <div className="admin-user-info">
              <h4>Administrator</h4>
              <span>System Admin</span>
            </div>
          </div>

          <button
            className="admin-logout-button"
            onClick={handleLogout}
          >
            <FaSignOutAlt />
            <span>Logout</span>
          </button>
        </div>

      </aside>
    </>
  );
}

export default AdminSidebar;
