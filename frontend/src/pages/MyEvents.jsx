
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import API from '../services/api';
import './MyEvents.css';

function MyEvents() {
    const navigate = useNavigate();

    const [events, setEvents] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    const fetchEvents = async () => {
        try {
            const response = await API.get('/api/events');
            setEvents(response.data);
            setError('');
        } catch (error) {
            setError(
                error.response?.data?.message ||
                'Unable to load events.'
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchEvents();
    }, []);

    const handlePublish = async (eventId) => {
        try {
            await API.post(`/api/events/${eventId}/publish`);
            alert('Event published successfully!');
            await fetchEvents();
        } catch (error) {
            alert(
                error.response?.data?.message ||
                'Unable to publish event.'
            );
        }
    };

    if (loading) {
        return <div className="events-loading">Loading your events...</div>;
    }

    return (
        <div className="events-page">

            <header className="events-navbar">
                <div className="events-brand">
                    <span className="events-brand-icon">E</span>
                    EventHub
                </div>

                <button
                    className="events-back-button"
                    onClick={() => navigate('/dashboard')}
                >
                    ← Dashboard
                </button>
            </header>

            <main className="events-main">

                <section className="events-heading">
                    <div>
                        <p className="events-label">EVENT MANAGEMENT</p>
                        <h1>My Events</h1>
                        <p>Manage, publish and track all your events.</p>
                    </div>

                    <button
                        className="events-create-button"
                        onClick={() => navigate('/create-event')}
                    >
                        + Create New Event
                    </button>
                </section>

                <div className="events-count">
                    {events.length} {events.length === 1 ? 'Event' : 'Events'}
                </div>

                {error && (
                    <div className="events-error">{error}</div>
                )}

                {events.length === 0 ? (
                    <div className="events-empty">
                        <div className="empty-icon">📅</div>
                        <h2>No events yet</h2>
                        <p>Create your first event to get started.</p>
                        <button
                            className="events-create-button"
                            onClick={() => navigate('/create-event')}
                        >
                            Create Your First Event
                        </button>
                    </div>
                ) : (

                    <div className="events-grid">

                        {events.map((event) => (
                            <article className="event-card" key={event.id}>

                                <div className="event-card-top">
                                    <span className="event-card-icon">📅</span>

                                    <span className={`event-status ${
                                        event.status === 'PUBLISHED'
                                            ? 'published'
                                            : 'draft'
                                    }`}>
                                        {event.status}
                                    </span>
                                </div>

                                <p className="event-id">
                                    EVENT #{event.id}
                                </p>

                                <h2>{event.title}</h2>

                                <p className="event-description">
                                    {event.description || 'No description provided.'}
                                </p>

                                <div className="event-information">
                                    <p>
                                        <strong>📍 Venue:</strong> {event.venue || 'Not specified'}
                                    </p>

                                    <p>
                                        <strong>🕒 Start:</strong> {event.startDateTime}
                                    </p>

                                    <p>
                                        <strong>🕒 End:</strong> {event.endDateTime}
                                    </p>
                                </div>

                                <div className="event-actions">

                                    {event.status === 'DRAFT' && (
                                        <button
                                            className="publish-button"
                                            onClick={() => handlePublish(event.id)}
                                        >
                                            Publish Event
                                        </button>
                                    )}

                                    {event.status === 'PUBLISHED' && (
                                        <button
                                            className="view-public-button"
                                            onClick={() => navigate(`/public/events/${event.slug}`)}
                                        >
                                            View Public Page ↗
                                        </button>
                                    )}

                                    <button
                                        onClick={() => navigate(`/events/${event.id}/page-builder`)}
                                    >
                                        Build Landing Page
                                    </button>

                                    <button
                                        onClick={() => navigate(`/events/${event.id}/registration-builder`)}
                                    >
                                        Build Registration Form
                                    </button>

                                    <button
                                        onClick={() => navigate(`/events/${event.id}/ticket-categories`)}
                                    >
                                        Manage Ticket Categories
                                    </button>

                                    <button
                                        onClick={() => navigate(`/events/${event.id}/participants`)}
                                    >
                                        Manage Participants
                                    </button>

                                </div>

                            </article>
                        ))}

                    </div>
                )}

            </main>
        </div>
    );
}

export default MyEvents;
