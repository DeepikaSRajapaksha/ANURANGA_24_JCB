
import React, { useEffect, useMemo, useState } from "react";
import {
  FaPlus,
  FaSearch,
  FaEdit,
  FaTrash,
  FaTimes,
  FaUsers,
  FaSync
} from "react-icons/fa";

import {
  getUsers,
  createUser,
  updateUser,
  deleteUser
} from "../../../services/userService";

import "./Users.css";

const initialForm = {
  name: "",
  email: "",
  password: "",
  password_confirmation: "",
  role: "staff"
};

function Users() {
  const [users, setUsers] = useState([]);
  const [form, setForm] = useState(initialForm);

  const [editingId, setEditingId] = useState(null);
  const [showForm, setShowForm] = useState(false);

  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  // Load all users
  const loadUsers = async () => {
    try {
      setLoading(true);

      const data = await getUsers();

      setUsers(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error("Unable to load users:", error);

      setErrorMessage(
        error.response?.data?.message || "Unable to load users."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadUsers();
  }, []);

  // Search users
  const filteredUsers = useMemo(() => {
    const keyword = search.toLowerCase().trim();

    return users.filter((user) =>
      [user.name, user.email, user.role]
        .some((value) =>
          String(value ?? "").toLowerCase().includes(keyword)
        )
    );
  }, [users, search]);

  // Open create form
  const openCreateForm = () => {
    setEditingId(null);
    setForm(initialForm);
    setErrors({});
    setMessage("");
    setErrorMessage("");
    setShowForm(true);
  };

  // Open edit form
  const openEditForm = (user) => {
    setEditingId(user.id);

    setForm({
      name: user.name,
      email: user.email,
      password: "",
      password_confirmation: "",
      role: user.role
    });

    setErrors({});
    setMessage("");
    setErrorMessage("");
    setShowForm(true);
  };

  // Handle form fields
  const handleChange = (event) => {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value
    }));
  };

  // Close form
  const closeForm = () => {
    setShowForm(false);
    setEditingId(null);
    setForm(initialForm);
    setErrors({});
  };

  // Submit create or update
  const handleSubmit = async (event) => {
    event.preventDefault();

    setSaving(true);
    setErrors({});
    setMessage("");
    setErrorMessage("");

    const payload = {
      name: form.name.trim(),
      email: form.email.trim(),
      role: form.role
    };

    if (!editingId || form.password) {
      payload.password = form.password;
      payload.password_confirmation = form.password_confirmation;
    }

    try {
      if (editingId) {
        await updateUser(editingId, payload);
        setMessage("User updated successfully.");
      } else {
        await createUser(payload);
        setMessage("User created successfully.");
      }

      closeForm();
      await loadUsers();

    } catch (error) {
      const response = error.response?.data;

      if (response?.errors) {
        setErrors(response.errors);
      }

      setErrorMessage(
        response?.message || "Something went wrong. Please try again."
      );

    } finally {
      setSaving(false);
    }
  };

  // Delete user
  const handleDelete = async (user) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete ${user.name}?`
    );

    if (!confirmed) return;

    setMessage("");
    setErrorMessage("");

    try {
      await deleteUser(user.id);

      setMessage("User deleted successfully.");

      await loadUsers();

    } catch (error) {
      setErrorMessage(
        error.response?.data?.message || "Unable to delete user."
      );
    }
  };

  return (
    <div className="users-page">

      {/* Page Header */}
      <div className="users-page-header">
        <div>
          <h1>User Management</h1>
          <p>Manage administrator and staff accounts.</p>
        </div>

        <button
          className="users-add-button"
          onClick={openCreateForm}
        >
          <FaPlus />
          Add New User
        </button>
      </div>

      {/* Messages */}
      {message && (
        <div className="users-alert success">
          {message}
          <button onClick={() => setMessage("")}>
            <FaTimes />
          </button>
        </div>
      )}

      {errorMessage && (
        <div className="users-alert error">
          {errorMessage}
          <button onClick={() => setErrorMessage("")}>
            <FaTimes />
          </button>
        </div>
      )}

      {/* Statistics */}
      <div className="users-summary">
        <div className="users-summary-card">
          <div className="users-summary-icon">
            <FaUsers />
          </div>

          <div>
            <span>Total Users</span>
            <h2>{users.length}</h2>
          </div>
        </div>

        <div className="users-summary-card">
          <div className="users-summary-icon admin-icon">
            <FaUsers />
          </div>

          <div>
            <span>Administrators</span>
            <h2>
              {users.filter((user) => user.role === "admin").length}
            </h2>
          </div>
        </div>

        <div className="users-summary-card">
          <div className="users-summary-icon staff-icon">
            <FaUsers />
          </div>

          <div>
            <span>Staff Members</span>
            <h2>
              {users.filter((user) => user.role === "staff").length}
            </h2>
          </div>
        </div>
      </div>

      {/* User Table Section */}
      <div className="users-table-container">

        <div className="users-table-header">
          <div>
            <h3>All Users</h3>
            <p>View and manage registered accounts.</p>
          </div>

          <div className="users-table-actions">
            <div className="users-search">
              <FaSearch />

              <input
                type="text"
                placeholder="Search users..."
                value={search}
                onChange={(event) => setSearch(event.target.value)}
              />
            </div>

            <button
              className="users-refresh-button"
              onClick={loadUsers}
              title="Refresh users"
            >
              <FaSync />
            </button>
          </div>
        </div>

        {loading ? (
          <div className="users-loading">
            Loading users...
          </div>
        ) : (
          <div className="users-table-scroll">
            <table className="users-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>User</th>
                  <th>Email</th>
                  <th>Role</th>
                  <th>Joined Date</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {filteredUsers.length > 0 ? (
                  filteredUsers.map((user) => (
                    <tr key={user.id}>
                      <td>#{user.id}</td>

                      <td>
                        <div className="users-name-cell">
                          <div className="users-avatar">
                            {user.name?.charAt(0).toUpperCase()}
                          </div>

                          <strong>{user.name}</strong>
                        </div>
                      </td>

                      <td>{user.email}</td>

                      <td>
                        <span
                          className={`users-role ${user.role}`}
                        >
                          {user.role}
                        </span>
                      </td>

                      <td>
                        {user.created_at
                          ? new Date(user.created_at).toLocaleDateString()
                          : "—"}
                      </td>

                      <td>
                        <div className="users-action-buttons">

                          <button
                            className="users-edit-button"
                            onClick={() => openEditForm(user)}
                            title="Edit user"
                          >
                            <FaEdit />
                          </button>

                          <button
                            className="users-delete-button"
                            onClick={() => handleDelete(user)}
                            title="Delete user"
                          >
                            <FaTrash />
                          </button>

                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="6" className="users-empty">
                      No users found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        )}

      </div>

      {/* Create / Edit Modal */}
      {showForm && (
        <div className="users-modal-overlay">

          <div className="users-modal">

            <div className="users-modal-header">
              <div>
                <h2>
                  {editingId ? "Update User" : "Create New User"}
                </h2>

                <p>
                  {editingId
                    ? "Update account information."
                    : "Enter details to create a new account."}
                </p>
              </div>

              <button
                className="users-modal-close"
                onClick={closeForm}
                type="button"
              >
                <FaTimes />
              </button>
            </div>

            <form onSubmit={handleSubmit}>

              <div className="users-form-group">
                <label>Full Name *</label>

                <input
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Enter full name"
                  required
                />

                {errors.name && (
                  <small className="field-error">
                    {errors.name[0]}
                  </small>
                )}
              </div>

              <div className="users-form-group">
                <label>Email Address *</label>

                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="Enter email address"
                  required
                />

                {errors.email && (
                  <small className="field-error">
                    {errors.email[0]}
                  </small>
                )}
              </div>

              <div className="users-form-group">
                <label>
                  Password {editingId ? "(Leave blank to keep current)" : "*"}
                </label>

                <input
                  type="password"
                  name="password"
                  value={form.password}
                  onChange={handleChange}
                  placeholder={editingId ? "Optional new password" : "Enter password"}
                  required={!editingId}
                  minLength={8}
                />

                {errors.password && (
                  <small className="field-error">
                    {errors.password[0]}
                  </small>
                )}
              </div>

              <div className="users-form-group">
                <label>Confirm Password</label>

                <input
                  type="password"
                  name="password_confirmation"
                  value={form.password_confirmation}
                  onChange={handleChange}
                  placeholder="Confirm password"
                  required={!editingId || Boolean(form.password)}
                />
              </div>

              <div className="users-form-group">
                <label>User Role *</label>

                <select
                  name="role"
                  value={form.role}
                  onChange={handleChange}
                  required
                >
                  <option value="staff">Staff</option>
                  <option value="admin">Administrator</option>
                </select>

                {errors.role && (
                  <small className="field-error">
                    {errors.role[0]}
                  </small>
                )}
              </div>

              <div className="users-modal-buttons">

                <button
                  type="button"
                  className="users-cancel-button"
                  onClick={closeForm}
                  disabled={saving}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="users-submit-button"
                  disabled={saving}
                >
                  {saving
                    ? "Saving..."
                    : editingId
                      ? "Update User"
                      : "Create User"}
                </button>

              </div>

            </form>

          </div>
        </div>
      )}

    </div>
  );
}

export default Users;
