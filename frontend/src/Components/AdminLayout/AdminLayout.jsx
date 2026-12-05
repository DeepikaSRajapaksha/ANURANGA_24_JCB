
import React, { useState } from "react";
import { Outlet } from "react-router-dom";
import { FaBars, FaBell } from "react-icons/fa";

import AdminSidebar from "./AdminSidebar";
import "./AdminLayout.css";

function AdminLayout() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="admin-layout">

      <AdminSidebar
        isOpen={isOpen}
        closeSidebar={() => setIsOpen(false)}
      />

      <div className="admin-main">

        <header className="admin-topbar">

          <button
            className="admin-menu-toggle"
            onClick={() => setIsOpen(true)}
            aria-label="Open sidebar"
          >
            <FaBars />
          </button>

          <div className="admin-topbar-title">
            <h3>Admin Dashboard</h3>
            <span>JCB Rental Management System</span>
          </div>

          <button
            className="admin-notification-button"
            aria-label="Notifications"
          >
            <FaBell />
          </button>

        </header>

        <main className="admin-content">
          <Outlet />
        </main>

      </div>

    </div>
  );
}

export default AdminLayout;
