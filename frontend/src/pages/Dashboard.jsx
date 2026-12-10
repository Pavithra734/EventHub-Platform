
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import API from '../services/api';
import './Dashboard.css';

function Dashboard() {
    const navigate = useNavigate();

    const [dashboard, setDashboard] = useState({
        totalEvents: 0,
        publishedEvents: 0,
        draftEvents: 0,
        totalRegistrations: 0
    });

    const [loading, setLoading] = useState(true);

    const organizationName =
        localStorage.getItem('organizationName') || 'Organizer';

    useEffect(() => {
        const fetchDashboard = async () => {
            try {
                const response = await API.get('/api/dashboard');
                setDashboard(response.data);
            } catch (error) {
                console.error('Dashboard loading failed:', error);

                if (error.response?.status === 401) {
                    localStorage.clear();
                    navigate('/');
                }
            } finally {
                setLoading(false);
            }
        };

        fetchDashboard();
    }, [navigate]);

    const handleLogout = () => {
        localStorage.clear();
        navigate('/');
    };

    if (loading) {
        return <div className="dashboard-loading">Loading Dashboard...</div>;
    }

    const stats = [
        {
            title: 'Total Events',
            value: dashboard.totalEvents,
            icon: '📅',
            description: 'Events created',
            color: 'blue'
        },
        {
            title: 'Published Events',
            value: dashboard.publishedEvents,
            icon: '🌐',
            description: 'Live events',
            color: 'green'
        },
        {
            title: 'Draft Events',
            value: dashboard.draftEvents,
            icon: '📝',
            description: 'Unpublished events',
            color: 'orange'
        },
        {
            title: 'Total Registrations',
            value: dashboard.totalRegistrations,
            icon: '👥',
            description: 'Registered participants',
            color: 'purple'
        }
    ];

    return (
        <div className="dashboard-page">

            <header className="dashboard-navbar">
                <div className="dashboard-brand">
                    <span className="brand-icon">E</span>
                    <span>EventHub</span>
                </div>

                <div className="dashboard-nav-actions">
                    <button
                        className="nav-button"
                        onClick={() => navigate('/my-events')}
                    >
                        My Events
                    </button>

                    <button
                        className="logout-button"
                        onClick={handleLogout}
                    >
                        Logout
                    </button>
                </div>
            </header>

            <main className="dashboard-main">

                <section className="dashboard-welcome">
                    <div>
                        <p className="welcome-label">ORGANIZER DASHBOARD</p>
                        <h1>Welcome, {organizationName}!</h1>
                        <p className="welcome-description">
                            Manage your events and track participant registrations
                            from one place.
                        </p>
                    </div>

                    <button
                        className="create-event-button"
                        onClick={() => navigate('/create-event')}
                    >
                        + Create New Event
                    </button>
                </section>

                <section className="dashboard-overview">
                    <div className="section-heading">
                        <div>
                            <h2>Overview</h2>
                            <p>Here's what's happening with your events.</p>
                        </div>
                    </div>

                    <div className="dashboard-stats">
                        {stats.map((stat) => (
                            <div
                                className="stat-card"
                                key={stat.title}
                            >
                                <div className={`stat-icon ${stat.color}`}>
                                    {stat.icon}
                                </div>

                                <p className="stat-title">{stat.title}</p>

                                <h2 className="stat-value">
                                    {stat.value}
                                </h2>

                                <p className="stat-description">
                                    {stat.description}
                                </p>
                            </div>
                        ))}
                    </div>
                </section>

                <section className="dashboard-quick-actions">
                    <h2>Quick Actions</h2>

                    <div className="quick-action-card">
                        <div>
                            <h3>Manage Your Events</h3>
                            <p>
                                View, publish and manage your existing events.
                            </p>
                        </div>

                        <button onClick={() => navigate('/my-events')}>
                            View My Events →
                        </button>
                    </div>
                </section>

                <footer className="dashboard-footer">
                    © 2026 EventHub. All rights reserved.
                </footer>

            </main>
        </div>
    );
}

export default Dashboard;
