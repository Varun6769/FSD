import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './AdminDashboard.css';

function AdminDashboard() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('dashboard');
  const [bookings, setBookings] = useState([]);
  const [technicians, setTechnicians] = useState([]);
  const [stats, setStats] = useState({
    totalBookings: 0,
    pendingBookings: 0,
    completedBookings: 0,
    totalRevenue: 0,
    activeTechnicians: 0
  });
  const [showModal, setShowModal] = useState(false);
  const [selectedBooking, setSelectedBooking] = useState(null);

  const user = JSON.parse(localStorage.getItem('user') || '{}');

  // Mock data - in real app, this would come from API
  useEffect(() => {
    // Mock bookings data
    const mockBookings = [
      {
        id: 1,
        customerName: 'Lakesh kumar',
        customerPhone: '9455862148',
        customerEmail: 'laeshumar@gmail.com',
        serviceType: 'Laptop',
        address: '123 Main St, Vellakovil',
        issue: 'Power outlet not working',
        date: '2025-10-26',
        time: '10:00 AM',
        status: 'pending-approval',
        technician: null,
        price: 1999
      },
      {
        id: 2,
        customerName: 'Varun',
        customerPhone: '7339080707',
        customerEmail: 'varun@gmail.com',
        serviceType: 'Washing Machine',
        address: 'puduppai',
        issue: 'Ceiling fan installation',
        date: '2025-10-26',
        time: '2:00 PM',
        status: 'confirmed',
        technician: 'Mike Wilson',
        price: 1200
      },
      {
        id: 3,
        customerName: 'Shanmugavel',
        customerPhone: '8753145255',
        customerEmail: 'shanmugavel@gmail.com',
        serviceType: 'Microwave Oven ',
        address: 'Iluppai Kinaru',
        issue: 'Circuit breaker tripping',
        date: '2025-10-27',
        time: '11:00 AM',
        status: 'pending-approval',
        technician: null,
        price: 700
      },
      {
        id: 4,
        customerName: 'Varshini',
        customerPhone: '9484858669',
        customerEmail: 'varshini@gmail.com.com',
        serviceType: 'Refrigerator',
        address: 'Near high school',
        issue: 'Electrical panel inspection',
        date: '2025-01-12',
        time: '3:00 PM',
        status: 'completed',
        technician: 'Balusamy',
        price: 800
      }
    ];

    // Mock technicians data
    const mockTechnicians = [
      {
        id: 1,
        name: 'Balusamy',
        email: 'baluSamy@gmail.com',
        phone: '9788124820',
        specialty: ['Electrical Repair', 'Installation'],
        status: 'available',
        rating: 4.8,
        completedJobs: 45
      },
      {
        id: 2,
        name: 'Chandru',
        email: 'chandru@gmail.com',
        phone: '9458625554',
        specialty: ['Emergency', 'Maintenance'],
        status: 'busy',
        rating: 4.9,
        completedJobs: 52
      },
      {
        id: 3,
        name: 'James',
        email: 'james@gmail.com',
        phone: '9872584359',
        specialty: ['Installation', 'Electrical Repair'],
        status: 'available',
        rating: 4.7,
        completedJobs: 38
      },
    ];

    setBookings(mockBookings);
    setTechnicians(mockTechnicians);

    // Calculate stats
    const totalBookings = mockBookings.length;
    const pendingBookings = mockBookings.filter(b => b.status === 'pending-approval').length;
    const completedBookings = mockBookings.filter(b => b.status === 'completed').length;
    const totalRevenue = mockBookings.reduce((sum, booking) => sum + booking.price, 0);
    const activeTechnicians = mockTechnicians.filter(t => t.status === 'available' || t.status === 'busy').length;

    setStats({
      totalBookings,
      pendingBookings,
      completedBookings,
      totalRevenue,
      activeTechnicians
    });
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/'); // Changed from '/login' to '/' for home page
  };

  // Accept booking function
  const acceptBooking = (bookingId) => {
    setBookings(prev => {
      const updated = prev.map(booking =>
        booking.id === bookingId ? { ...booking, status: 'confirmed' } : booking
      );
      // update stats based on updated bookings
      updateStatsFromBookings(updated);
      return updated;
    });
    alert(`Booking #${bookingId} has been accepted!`);
  };

  // Reject booking function
  const rejectBooking = (bookingId) => {
    if (window.confirm('Are you sure you want to reject this booking?')) {
      setBookings(prev => prev.map(booking => 
        booking.id === bookingId ? { ...booking, status: 'cancelled' } : booking
      ));
      alert(`Booking #${bookingId} has been rejected!`);
    }
  };

  const updateBookingStatus = (bookingId, newStatus) => {
    setBookings(prev => {
      const updated = prev.map(booking =>
        booking.id === bookingId ? { ...booking, status: newStatus } : booking
      );
      updateStatsFromBookings(updated);
      return updated;
    });
  };

  const updateStatsFromBookings = (bookingList) => {
    const totalBookings = bookingList.length;
    const pendingBookings = bookingList.filter(b => b.status === 'pending-approval').length;
    const completedBookings = bookingList.filter(b => b.status === 'completed').length;
    const totalRevenue = bookingList.reduce((sum, booking) => sum + (booking.price || 0), 0);
    setStats(prev => ({ ...prev, totalBookings, pendingBookings, completedBookings, totalRevenue }));
  };

  const assignTechnician = (bookingId, technicianName) => {
    setBookings(prev => prev.map(booking => 
      booking.id === bookingId ? { ...booking, technician: technicianName, status: 'confirmed' } : booking
    ));
  };

  const getStatusBadge = (status) => {
    const statusColors = {
      'pending-approval': 'status-pending',
      'pending': 'status-pending',
      'confirmed': 'status-confirmed',
      'in-progress': 'status-in-progress',
      'completed': 'status-completed',
      'cancelled': 'status-cancelled'
    };
    return <span className={`status-badge ${statusColors[status]}`}>{status.replace('-', ' ')}</span>;
  };

  const getTechnicianStatus = (status) => {
    const statusColors = {
      available: 'tech-available',
      busy: 'tech-busy',
      offline: 'tech-offline'
    };
    return <span className={`tech-status ${statusColors[status]}`}>{status}</span>;
  };

  return (
    <div className="admin-dashboard">
      {/* Header */}
      <header className="dashboard-header">
        <div className="header-left">
          <h1>RepairMate </h1>
          <span className="welcome-text">Welcome back, {user.email}</span>
        </div>
        <div className="header-right">
          <div className="admin-info">
            <button onClick={handleLogout} className="logout-btn">
              Logout
            </button>
          </div>
        </div>
      </header>

      <div className="dashboard-container">
        {/* Sidebar */}
        <nav className="sidebar">
          <ul className="nav-menu">
            <li className={activeTab === 'dashboard' ? 'nav-item active' : 'nav-item'}>
              <button onClick={() => setActiveTab('dashboard')}>
                <i className="fas fa-tachometer-alt"></i>
                Dashboard
              </button>
            </li>
            <li className={activeTab === 'bookings' ? 'nav-item active' : 'nav-item'}>
              <button onClick={() => setActiveTab('bookings')}>
                <i className="fas fa-calendar-check"></i>
                Bookings
                <span className="badge">{stats.pendingBookings}</span>
              </button>
            </li>
            <li className={activeTab === 'technicians' ? 'nav-item active' : 'nav-item'}>
              <button onClick={() => setActiveTab('technicians')}>
                <i className="fas fa-users-cog"></i>
                Technicians
              </button>
            </li>
            <li className={activeTab === 'customers' ? 'nav-item active' : 'nav-item'}>
              <button onClick={() => setActiveTab('customers')}>
                <i className="fas fa-users"></i>
                Customers
              </button>
            </li>
            <li className={activeTab === 'services' ? 'nav-item active' : 'nav-item'}>
              <button onClick={() => setActiveTab('services')}>
                <i className="fas fa-tools"></i>
                Services
              </button>
            </li>
            <li className={activeTab === 'reports' ? 'nav-item active' : 'nav-item'}>
              <button onClick={() => setActiveTab('reports')}>
                <i className="fas fa-chart-bar"></i>
                Reports
              </button>
            </li>
          </ul>
        </nav>

        {/* Main Content */}
        <main className="main-content">
          {/* Dashboard Tab */}
          {activeTab === 'dashboard' && (
            <div className="tab-content">
              <div className="stats-grid">
                <div className="stat-card">
                  <div className="stat-icon total-bookings">
                    <i className="fas fa-calendar"></i>
                  </div>
                  <div className="stat-info">
                    <h3>{stats.totalBookings}</h3>
                    <p>Total Bookings</p>
                  </div>
                </div>
                <div className="stat-card">
                  <div className="stat-icon pending">
                    <i className="fas fa-clock"></i>
                  </div>
                  <div className="stat-info">
                    <h3>{stats.pendingBookings}</h3>
                    <p>Pending Approvals</p>
                  </div>
                </div>
                <div className="stat-card">
                  <div className="stat-icon completed">
                    <i className="fas fa-check-circle"></i>
                  </div>
                  <div className="stat-info">
                    <h3>{stats.completedBookings}</h3>
                    <p>Completed</p>
                  </div>
                </div>
                <div className="stat-card">
                  <div className="stat-icon revenue">
                    <i className="fas fa-dollar-sign"></i>
                  </div>
                  <div className="stat-info">
                    <h3>${stats.totalRevenue}</h3>
                    <p>Total Revenue</p>
                  </div>
                </div>
                <div className="stat-card">
                  <div className="stat-icon technicians">
                    <i className="fas fa-users"></i>
                  </div>
                  <div className="stat-info">
                    <h3>{stats.activeTechnicians}</h3>
                    <p>Active Technicians</p>
                  </div>
                </div>
              </div>
              {showModal && selectedBooking && (
                <div className="modal-overlay" onClick={() => setShowModal(false)}>
                  <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                    <h3>Booking Details</h3>
                    <div className="modal-body">
                      <p><strong>Customer:</strong> {selectedBooking.customerName}</p>
                      <p><strong>Phone:</strong> {selectedBooking.customerPhone}</p>
                      <p><strong>Email:</strong> {selectedBooking.customerEmail}</p>
                      <p><strong>Service:</strong> {selectedBooking.serviceType}</p>
                      <p><strong>Issue:</strong> {selectedBooking.issue}</p>
                      <p><strong>Address:</strong> {selectedBooking.address}</p>
                      <p><strong>Date / Time:</strong> {selectedBooking.date} {selectedBooking.time}</p>
                      <p><strong>Technician:</strong> {selectedBooking.technician || 'Not assigned'}</p>
                      <p><strong>Price:</strong> ${selectedBooking.price}</p>
                    </div>
                    <div className="modal-actions">
                      {selectedBooking.status !== 'confirmed' ? (
                        <button
                          className="btn-approve"
                          onClick={() => { acceptBooking(selectedBooking.id); setShowModal(false); }}
                        >
                          Approve Booking
                        </button>
                      ) : (
                        <button className="btn-confirmed" disabled>Confirmed</button>
                      )}
                      <button className="btn-secondary" onClick={() => setShowModal(false)}>Close</button>
                    </div>
                  </div>
                </div>
              )}

              <div className="content-grid">
                <div className="recent-bookings">
                  <h2>Recent Bookings</h2>
                  <div className="bookings-list">
                    {bookings.slice(0, 5).map(booking => (
                      <div key={booking.id} className="booking-item">
                        <div className="booking-info">
                          <h4>{booking.customerName}</h4>
                          <p>{booking.serviceType} - {booking.date}</p>
                          <span className="booking-address">{booking.address}</span>
                        </div>
                        <div className="booking-meta">
                          {getStatusBadge(booking.status)}
                          <span className="booking-price">${booking.price}</span>
                          <div className="booking-actions">
                            <button
                              className="btn-sm btn-outline"
                              onClick={() => { setSelectedBooking(booking); setShowModal(true); }}
                            >
                              Show More
                            </button>
                            {booking.status !== 'confirmed' ? (
                              <button
                                className="btn-sm btn-approve"
                                onClick={() => acceptBooking(booking.id)}
                              >
                                Approve
                              </button>
                            ) : (
                              <button className="btn-sm btn-confirmed" disabled>
                                Confirmed
                              </button>
                            )}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="technician-status">
                  <h2>Technician Status</h2>
                  <div className="tech-list">
                    {technicians.map(tech => (
                      <div key={tech.id} className="tech-item">
                        <div className="tech-avatar">
                          {tech.name.charAt(0)}
                        </div>
                        <div className="tech-info">
                          <h4>{tech.name}</h4>
                          <p>{tech.specialty.join(', ')}</p>
                          <div className="tech-meta">
                            <span className="rating">⭐ {tech.rating}</span>
                            <span className="jobs">{tech.completedJobs} jobs</span>
                          </div>
                        </div>
                        <div className="tech-status-info">
                          {getTechnicianStatus(tech.status)}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Bookings Tab */}
          {activeTab === 'bookings' && (
            <div className="tab-content">
              <div className="tab-header">
                <h2>Service Bookings</h2>
                <div className="tab-actions">
                  <button className="btn-primary">
                    <i className="fas fa-plus"></i>
                    New Booking
                  </button>
                  <button className="btn-secondary">
                    <i className="fas fa-download"></i>
                    Export
                  </button>
                </div>
              </div>

              <div className="bookings-table">
                <table>
                  <thead>
                    <tr>
                      <th>Customer</th>
                      <th>Service</th>
                      <th>Date & Time</th>
                      <th>Address</th>
                      <th>Technician</th>
                      <th>Price</th>
                      <th>Status</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {bookings.map(booking => (
                      <tr key={booking.id}>
                        <td>
                          <div className="customer-cell">
                            <strong>{booking.customerName}</strong>
                            <span>{booking.customerPhone}</span>
                          </div>
                        </td>
                        <td>{booking.serviceType}</td>
                        <td>
                          {booking.date}<br />
                          <small>{booking.time}</small>
                        </td>
                        <td>{booking.address}</td>
                        <td>
                          {booking.technician || (
                            <select 
                              onChange={(e) => assignTechnician(booking.id, e.target.value)}
                              className="tech-select"
                              disabled={booking.status === 'pending-approval'}
                            >
                              <option value="">Assign</option>
                              {technicians.filter(t => t.status === 'available').map(tech => (
                                <option key={tech.id} value={tech.name}>
                                  {tech.name}
                                </option>
                              ))}
                            </select>
                          )}
                        </td>
                        <td>${booking.price}</td>
                        <td>{getStatusBadge(booking.status)}</td>
                        <td>
                          <div className="action-buttons">
                            {booking.status === 'pending-approval' && (
                              <>
                                <button 
                                  className="btn-sm btn-success"
                                  onClick={() => acceptBooking(booking.id)}
                                >
                                  Accept
                                </button>
                                <button 
                                  className="btn-sm btn-danger"
                                  onClick={() => rejectBooking(booking.id)}
                                >
                                  Reject
                                </button>
                              </>
                            )}
                            {booking.status === 'confirmed' && (
                              <button 
                                className="btn-sm btn-primary"
                                onClick={() => updateBookingStatus(booking.id, 'in-progress')}
                              >
                                Start
                              </button>
                            )}
                            {booking.status === 'in-progress' && (
                              <button 
                                className="btn-sm btn-success"
                                onClick={() => updateBookingStatus(booking.id, 'completed')}
                              >
                                Complete
                              </button>
                            )}
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Technicians Tab */}
          {activeTab === 'technicians' && (
            <div className="tab-content">
              <div className="tab-header">
                <h2>Technicians</h2>
                <div className="tab-actions">
                  <button className="btn-primary">
                    <i className="fas fa-plus"></i>
                    Add Technician
                  </button>
                </div>
              </div>

              <div className="technicians-grid">
                {technicians.map(tech => (
                  <div key={tech.id} className="technician-card">
                    <div className="tech-card-header">
                      <div className="tech-avatar-large">
                        {tech.name.charAt(0)}
                      </div>
                      <div className="tech-basic-info">
                        <h3>{tech.name}</h3>
                        <p>{tech.email}</p>
                        {getTechnicianStatus(tech.status)}
                      </div>
                    </div>
                    
                    <div className="tech-details">
                      <div className="detail-item">
                        <span className="label">Phone:</span>
                        <span>{tech.phone}</span>
                      </div>
                      <div className="detail-item">
                        <span className="label">Specialty:</span>
                        <span>{tech.specialty.join(', ')}</span>
                      </div>
                      <div className="detail-item">
                        <span className="label">Rating:</span>
                        <span>⭐ {tech.rating} ({tech.completedJobs} jobs)</span>
                      </div>
                    </div>

                    <div className="tech-actions">
                      <button className="btn-sm btn-primary">View Profile</button>
                      <button className="btn-sm btn-secondary">Message</button>
                      <button className="btn-sm btn-warning">Schedule</button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Other tabs can be implemented similarly */}
          {activeTab === 'customers' && (
            <div className="tab-content">
              <h2>Customers Management</h2>
              <p>Customer management features coming soon...</p>
            </div>
          )}

          {activeTab === 'services' && (
            <div className="tab-content">
              <h2>Services & Pricing</h2>
              <p>Service management features coming soon...</p>
            </div>
          )}

          {activeTab === 'reports' && (
            <div className="tab-content">
              <h2>Reports & Analytics</h2>
              <p>Reporting features coming soon...</p>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}

export default AdminDashboard;