
import React, { useEffect, useState } from 'react';
import driverService from "../../../services/driverService";
import './Drivers.css';

const initialForm = {
    full_name: '',
    nic_number: '',
    phone_number: '',
    email: '',
    address: '',
    licence_number: '',
    licence_expiry_date: '',
    experience_years: 0,
    status: 'available',
    profile_image: null,
    licence_image: null,
};

function Drivers() {

    const [drivers, setDrivers] = useState([]);
    const [formData, setFormData] = useState(initialForm);

    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState('');
    const [validationErrors, setValidationErrors] = useState({});

    const [showModal, setShowModal] = useState(false);
    const [editingId, setEditingId] = useState(null);

    const [search, setSearch] = useState('');
    const [filter, setFilter] = useState('all');

    const [selectedDriver, setSelectedDriver] = useState(null);

    // Fetch drivers
    const fetchDrivers = async () => {
        try {
            setLoading(true);

            const params = {};

            if (search.trim()) {
                params.search = search.trim();
            }

            if (filter !== 'all') {
                params.status = filter;
            }

            const response = await driverService.getDrivers(params);

            setDrivers(response.drivers || []);

            setError('');
        } catch (err) {
            setError(
                err.response?.data?.message ||
                'Unable to load drivers. Please check your backend.'
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchDrivers();
    }, [search, filter]);

    // Handle inputs
    const handleChange = (e) => {
        const { name, value, files } = e.target;

        setFormData(prev => ({
            ...prev,
            [name]: files ? files[0] : value,
        }));
    };

    // Open add modal
    const openAddModal = () => {
        setEditingId(null);
        setFormData(initialForm);
        setValidationErrors({});
        setShowModal(true);
    };

    // Open edit modal
    const openEditModal = (driver) => {
        setEditingId(driver.id);

        setFormData({
            full_name: driver.full_name || '',
            nic_number: driver.nic_number || '',
            phone_number: driver.phone_number || '',
            email: driver.email || '',
            address: driver.address || '',
            licence_number: driver.licence_number || '',
            licence_expiry_date: driver.licence_expiry_date
                ? driver.licence_expiry_date.split('T')[0]
                : '',
            experience_years: driver.experience_years ?? 0,
            status: driver.status || 'available',
            profile_image: null,
            licence_image: null,
        });

        setValidationErrors({});
        setShowModal(true);
    };

    // Close modal
    const closeModal = () => {
        setShowModal(false);
        setEditingId(null);
        setFormData(initialForm);
        setValidationErrors({});
    };

    // Submit form
    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            setSaving(true);
            setValidationErrors({});
            setError('');

            const data = new FormData();

            Object.entries(formData).forEach(([key, value]) => {
                if (value !== null && value !== '') {
                    data.append(key, value);
                }
            });

            if (editingId) {
                await driverService.updateDriver(editingId, data);
                alert('Driver updated successfully!');
            } else {
                await driverService.createDriver(data);
                alert('Driver added successfully!');
            }

            closeModal();
            await fetchDrivers();

        } catch (err) {
            if (err.response?.status === 422) {
                setValidationErrors(err.response.data.errors || {});
                setError(err.response.data.message || 'Please check the entered information.');
            } else {
                setError(
                    err.response?.data?.message ||
                    'Something went wrong. Please try again.'
                );
            }
        } finally {
            setSaving(false);
        }
    };

    // Delete driver
    const handleDelete = async (id) => {
        if (!window.confirm('Are you sure you want to delete this driver?')) {
            return;
        }

        try {
            await driverService.deleteDriver(id);
            alert('Driver deleted successfully!');
            await fetchDrivers();
        } catch (err) {
            alert(
                err.response?.data?.message ||
                'Unable to delete driver.'
            );
        }
    };

    // Image URL
    const getImageUrl = (path) => {
        if (!path) return null;

        return `http://localhost:8000/storage/${path}`;
    };

    // Licence expiry
    const getLicenceStatus = (date) => {
        if (!date) return 'Unknown';

        const expiry = new Date(`${date}T00:00:00`);
        const today = new Date();
        today.setHours(0, 0, 0, 0);

        const days = Math.ceil(
            (expiry - today) / (1000 * 60 * 60 * 24)
        );

        if (days < 0) return 'Expired';
        if (days <= 30) return 'Expiring Soon';

        return 'Valid';
    };

    // Statistics
    const totalDrivers = drivers.length;
    const availableDrivers = drivers.filter(d => d.status === 'available').length;
    const assignedDrivers = drivers.filter(d => d.status === 'assigned').length;
    const inactiveDrivers = drivers.filter(d => d.status === 'inactive').length;

    return (
        <div className="drivers-page">

            {/* Header */}
            <div className="drivers-header">
                <div>
                    <h2>Drivers Management</h2>
                    <p>Manage driver information and driving licences.</p>
                </div>

                <button className="add-driver-btn" onClick={openAddModal}>
                    + Add New Driver
                </button>
            </div>

            {/* Statistics */}
            <div className="driver-stats">

                <div className="driver-stat-card">
                    <span>Total Drivers</span>
                    <h2>{totalDrivers}</h2>
                </div>

                <div className="driver-stat-card">
                    <span>Available</span>
                    <h2>{availableDrivers}</h2>
                </div>

                <div className="driver-stat-card">
                    <span>Assigned</span>
                    <h2>{assignedDrivers}</h2>
                </div>

                <div className="driver-stat-card">
                    <span>Inactive</span>
                    <h2>{inactiveDrivers}</h2>
                </div>

            </div>

            {/* Drivers Table */}
            <div className="drivers-content">

                <div className="drivers-toolbar">

                    <input
                        type="text"
                        placeholder="Search name, NIC, licence or phone..."
                        value={search}
                        onChange={e => setSearch(e.target.value)}
                    />

                    <select
                        value={filter}
                        onChange={e => setFilter(e.target.value)}
                    >
                        <option value="all">All Drivers</option>
                        <option value="available">Available</option>
                        <option value="assigned">Assigned</option>
                        <option value="inactive">Inactive</option>
                    </select>

                </div>

                {error && !showModal && (
                    <div className="driver-error">{error}</div>
                )}

                <div className="drivers-table-wrapper">

                    <table className="drivers-table">

                        <thead>
                            <tr>
                                <th>Driver</th>
                                <th>Contact</th>
                                <th>Licence Number</th>
                                <th>Expiry Date</th>
                                <th>Experience</th>
                                <th>Licence Status</th>
                                <th>Status</th>
                                <th>Actions</th>
                            </tr>
                        </thead>

                        <tbody>

                            {loading ? (
                                <tr>
                                    <td colSpan="8" className="empty-drivers">
                                        Loading drivers...
                                    </td>
                                </tr>
                            ) : drivers.length === 0 ? (
                                <tr>
                                    <td colSpan="8" className="empty-drivers">
                                        No drivers found.
                                    </td>
                                </tr>
                            ) : (

                                drivers.map(driver => {

                                    const licenceStatus = getLicenceStatus(
                                        driver.licence_expiry_date
                                    );

                                    return (
                                        <tr key={driver.id}>

                                            <td>
                                                <div className="driver-name-cell">

                                                    {driver.profile_image ? (
                                                        <img
                                                            src={getImageUrl(driver.profile_image)}
                                                            alt={driver.full_name}
                                                        />
                                                    ) : (
                                                        <div className="driver-avatar">
                                                            {driver.full_name?.charAt(0).toUpperCase()}
                                                        </div>
                                                    )}

                                                    <div>
                                                        <strong>{driver.full_name}</strong>
                                                        <small>{driver.nic_number}</small>
                                                    </div>

                                                </div>
                                            </td>

                                            <td>
                                                {driver.phone_number}
                                                <small>{driver.email || '-'}</small>
                                            </td>

                                            <td>{driver.licence_number}</td>

                                            <td>
                                                {driver.licence_expiry_date
                                                    ? new Date(driver.licence_expiry_date).toLocaleDateString('en-CA')
                                                    : '-'}
                                            </td>

                                            <td>{driver.experience_years} Years</td>

                                            <td>
                                                <span className={`licence-badge ${licenceStatus.toLowerCase().replace(' ', '-')}`}>
                                                    {licenceStatus}
                                                </span>
                                            </td>

                                            <td>
                                                <span className={`driver-status ${driver.status}`}>
                                                    {driver.status}
                                                </span>
                                            </td>

                                            <td>
                                                <div className="driver-actions">
                                                    <button onClick={() => setSelectedDriver(driver)}>
                                                        View
                                                    </button>

                                                    <button onClick={() => openEditModal(driver)}>
                                                        Edit
                                                    </button>

                                                    <button onClick={() => handleDelete(driver.id)}>
                                                        Delete
                                                    </button>
                                                </div>
                                            </td>

                                        </tr>
                                    );
                                })

                            )}

                        </tbody>

                    </table>

                </div>

            </div>

            {/* Add / Edit Modal */}
            {showModal && (

                <div className="driver-modal-overlay">

                    <div className="driver-modal">

                        <div className="driver-modal-header">
                            <div>
                                <h3>{editingId ? 'Edit Driver' : 'Add New Driver'}</h3>
                                <p>Enter driver personal and licence information.</p>
                            </div>

                            <button type="button" onClick={closeModal}>×</button>
                        </div>

                        {error && (
                            <div className="driver-error">{error}</div>
                        )}

                        <form onSubmit={handleSubmit}>

                            <h4>Personal Information</h4>

                            <div className="driver-form-grid">

                                <div>
                                    <label>Full Name *</label>
                                    <input name="full_name" value={formData.full_name} onChange={handleChange} required />
                                    {validationErrors.full_name && <small className="field-error">{validationErrors.full_name[0]}</small>}
                                </div>

                                <div>
                                    <label>NIC Number *</label>
                                    <input name="nic_number" value={formData.nic_number} onChange={handleChange} required />
                                    {validationErrors.nic_number && <small className="field-error">{validationErrors.nic_number[0]}</small>}
                                </div>

                                <div>
                                    <label>Phone Number *</label>
                                    <input name="phone_number" value={formData.phone_number} onChange={handleChange} required />
                                    {validationErrors.phone_number && <small className="field-error">{validationErrors.phone_number[0]}</small>}
                                </div>

                                <div>
                                    <label>Email Address</label>
                                    <input type="email" name="email" value={formData.email} onChange={handleChange} />
                                </div>

                                <div className="full-width">
                                    <label>Residential Address</label>
                                    <textarea name="address" value={formData.address} onChange={handleChange} rows="2" />
                                </div>

                            </div>

                            <h4>Driving Licence Information</h4>

                            <div className="driver-form-grid">

                                <div>
                                    <label>Licence Number *</label>
                                    <input name="licence_number" value={formData.licence_number} onChange={handleChange} required />
                                    {validationErrors.licence_number && <small className="field-error">{validationErrors.licence_number[0]}</small>}
                                </div>

                                <div>
                                    <label>Licence Expiry Date *</label>
                                    <input type="date" name="licence_expiry_date" value={formData.licence_expiry_date} onChange={handleChange} required />
                                    {validationErrors.licence_expiry_date && <small className="field-error">{validationErrors.licence_expiry_date[0]}</small>}
                                </div>

                                <div>
                                    <label>Driving Experience (Years)</label>
                                    <input type="number" min="0" max="80" name="experience_years" value={formData.experience_years} onChange={handleChange} />
                                </div>

                                <div>
                                    <label>Driver Status</label>
                                    <select name="status" value={formData.status} onChange={handleChange}>
                                        <option value="available">Available</option>
                                        <option value="assigned">Assigned</option>
                                        <option value="inactive">Inactive</option>
                                    </select>
                                </div>

                                <div>
                                    <label>Profile Photo</label>
                                    <input type="file" name="profile_image" accept="image/*" onChange={handleChange} />
                                </div>

                                <div>
                                    <label>Driving Licence Image</label>
                                    <input type="file" name="licence_image" accept="image/*" onChange={handleChange} />
                                </div>

                            </div>

                            <div className="driver-modal-actions">

                                <button type="button" className="cancel-btn" onClick={closeModal}>
                                    Cancel
                                </button>

                                <button type="submit" className="save-driver-btn" disabled={saving}>
                                    {saving ? 'Saving...' : editingId ? 'Update Driver' : 'Save Driver'}
                                </button>

                            </div>

                        </form>

                    </div>

                </div>

            )}

            
            {/* Driver Details Modal */}
            {selectedDriver && (
                <div
                    className="driver-modal-overlay"
                    onClick={() => setSelectedDriver(null)}
                >
                    <div
                        className="driver-profile-modal"
                        onClick={(e) => e.stopPropagation()}
                    >

                        {/* Header */}
                        <div className="driver-profile-header">
                            <div>
                                <span className="driver-profile-label">
                                    DRIVER MANAGEMENT
                                </span>
                                <h2>Driver Profile</h2>
                                <p>Complete driver information and licence details.</p>
                            </div>

                            <button
                                className="driver-profile-close"
                                onClick={() => setSelectedDriver(null)}
                            >
                                ×
                            </button>
                        </div>

                        {/* Profile Banner */}
                        <div className="driver-profile-banner">

                            <div className="driver-profile-avatar">
                                {selectedDriver.profile_image ? (
                                    <img
                                        src={getImageUrl(selectedDriver.profile_image)}
                                        alt={selectedDriver.full_name}
                                    />
                                ) : (
                                    <span>
                                        {selectedDriver.full_name?.charAt(0).toUpperCase()}
                                    </span>
                                )}
                            </div>

                            <div className="driver-profile-main">
                                <h2>{selectedDriver.full_name}</h2>
                                <p>Driver ID: #{selectedDriver.id}</p>

                                <span className={`driver-status ${selectedDriver.status}`}>
                                    {selectedDriver.status}
                                </span>
                            </div>

                            <div className="driver-profile-experience">
                                <strong>{selectedDriver.experience_years || 0}</strong>
                                <span>Years Experience</span>
                            </div>

                        </div>

                        {/* Personal Information */}
                        <div className="driver-profile-section">

                            <div className="driver-section-title">
                                <span className="driver-section-icon">👤</span>
                                <div>
                                    <h3>Personal Information</h3>
                                    <p>Driver's personal and contact details.</p>
                                </div>
                            </div>

                            <div className="driver-info-grid">

                                <div className="driver-info-item">
                                    <label>Full Name</label>
                                    <strong>{selectedDriver.full_name}</strong>
                                </div>

                                <div className="driver-info-item">
                                    <label>NIC Number</label>
                                    <strong>{selectedDriver.nic_number}</strong>
                                </div>

                                <div className="driver-info-item">
                                    <label>Phone Number</label>
                                    <strong>{selectedDriver.phone_number}</strong>
                                </div>

                                <div className="driver-info-item">
                                    <label>Email Address</label>
                                    <strong>{selectedDriver.email || 'Not provided'}</strong>
                                </div>

                                <div className="driver-info-item full-width">
                                    <label>Residential Address</label>
                                    <strong>{selectedDriver.address || 'Not provided'}</strong>
                                </div>

                            </div>
                        </div>

                        {/* Licence Information */}
                        <div className="driver-profile-section">

                            <div className="driver-section-title">
                                <span className="driver-section-icon">🪪</span>
                                <div>
                                    <h3>Driving Licence Information</h3>
                                    <p>Licence registration and validity details.</p>
                                </div>
                            </div>

                            <div className="driver-licence-card">

                                <div className="driver-licence-number">
                                    <label>Driving Licence Number</label>
                                    <h2>{selectedDriver.licence_number}</h2>
                                </div>

                                <div className="driver-info-grid">

                                    <div className="driver-info-item">
                                        <label>Licence Expiry Date</label>
                                        <strong>
                                            {selectedDriver.licence_expiry_date
                                                ? selectedDriver.licence_expiry_date.split('T')[0]
                                                : '-'}
                                        </strong>
                                    </div>

                                    <div className="driver-info-item">
                                        <label>Licence Status</label>
                                        <strong>
                                            {getLicenceStatus(selectedDriver.licence_expiry_date)}
                                        </strong>
                                    </div>

                                </div>

                                {getLicenceStatus(selectedDriver.licence_expiry_date) !== 'Valid' && (
                                    <div className="driver-licence-warning">
                                        <strong>
                                            {getLicenceStatus(selectedDriver.licence_expiry_date) === 'Expired'
                                                ? '⚠ Licence Expired'
                                                : '⚠ Licence Expiry Warning'}
                                        </strong>
                                        <p>
                                            {getLicenceStatus(selectedDriver.licence_expiry_date) === 'Expired'
                                                ? 'This driver has an expired licence. Do not assign this driver until the licence is renewed.'
                                                : 'This driving licence is expiring soon. Please verify the renewal.'}
                                        </p>
                                    </div>
                                )}

                            </div>

                        </div>

                        {/* Licence Document */}
                        <div className="driver-profile-section">

                            <div className="driver-section-title">
                                <span className="driver-section-icon">📄</span>
                                <div>
                                    <h3>Licence Document</h3>
                                    <p>Uploaded driving licence image.</p>
                                </div>
                            </div>

                            {selectedDriver.licence_image ? (
                                <div className="driver-document-card">
                                    <img
                                        src={getImageUrl(selectedDriver.licence_image)}
                                        alt="Driving Licence Document"
                                    />

                                    <a
                                        href={getImageUrl(selectedDriver.licence_image)}
                                        target="_blank"
                                        rel="noreferrer"
                                    >
                                        View Full Document ↗
                                    </a>
                                </div>
                            ) : (
                                <div className="driver-no-document">
                                    <span>📁</span>
                                    <p>No driving licence document uploaded.</p>
                                </div>
                            )}

                        </div>

                        {/* Footer */}
                        <div className="driver-profile-footer">

                            <button
                                className="driver-profile-edit"
                                onClick={() => {
                                    const driver = selectedDriver;
                                    setSelectedDriver(null);
                                    openEditModal(driver);
                                }}
                            >
                                Edit Driver Details
                            </button>

                            <button
                                className="driver-profile-done"
                                onClick={() => setSelectedDriver(null)}
                            >
                                Close
                            </button>

                        </div>

                    </div>
                </div>
            )}

        </div>
    );
}

export default Drivers;
