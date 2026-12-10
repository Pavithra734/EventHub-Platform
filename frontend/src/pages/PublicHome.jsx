
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import './PublicHome.css';

function PublicHome() {

    const navigate = useNavigate();

    const [events, setEvents] = useState([]);
    const [ticketAvailability, setTicketAvailability] = useState({});
    const [search, setSearch] = useState('');
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        fetchEvents();
    }, []);

    const fetchEvents = async () => {
        try {
            const response = await axios.get(
                'http://localhost:8080/api/public/events'
            );

            const publishedEvents = response.data;
            setEvents(publishedEvents);

            // Fetch ticket availability for every published event
            const availabilityResults = await Promise.all(
                publishedEvents.map(async (event) => {
                    try {
                        const ticketResponse = await axios.get(
                            `http://localhost:8080/api/public/events/${event.slug}/ticket-categories`
                        );

                        return {
                            slug: event.slug,
                            categories: ticketResponse.data
                        };
                    } catch (ticketError) {
                        console.error(
                            `Error fetching tickets for ${event.title}:`,
                            ticketError
                        );

                        return {
                            slug: event.slug,
                            categories: []
                        };
                    }
                })
            );

            const availabilityMap = {};

            availabilityResults.forEach((result) => {
                availabilityMap[result.slug] = result.categories;
            });

            setTicketAvailability(availabilityMap);

        } catch (error) {
            console.error('Error fetching events:', error);
            setError('Unable to load events. Please try again later.');
        } finally {
            setLoading(false);
        }
    };

    const filteredEvents = events.filter(event =>
        event.title.toLowerCase().includes(search.toLowerCase())
    );

    const formatDate = (dateTime) => {
        return new Date(dateTime).toLocaleString('en-IN', {
            day: '2-digit',
            month: 'short',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
    };

    return (
        <div className="public-home">

            <header className="public-header">
                <div className="public-logo">
                    <span className="logo-icon">E</span>
                    <span>EventHub</span>
                </div>

                <nav>
                    <button
                        className="organizer-login-btn"
                        onClick={() => navigate('/organizer-login')}
                    >
                        Organizer Login
                    </button>
                </nav>
            </header>

            <section className="public-hero">
                <span className="hero-tag">
                    DISCOVER • CONNECT • EXPERIENCE
                </span>

                <h1>Discover Amazing Events</h1>

                <p>
                    Find workshops, conferences and exciting learning
                    opportunities. Explore events and reserve your place.
                </p>

                <button
                    className="browse-btn"
                    onClick={() =>
                        document.getElementById('events-section')
                            ?.scrollIntoView({ behavior: 'smooth' })
                    }
                >
                    Browse Events ↓
                </button>
            </section>

            <section className="events-section" id="events-section">

                <div className="events-heading">
                    <div>
                        <span className="section-label">EXPLORE</span>
                        <h2>Upcoming Events</h2>
                        <p>Discover events published by our organizers.</p>
                    </div>

                    <div className="event-count">
                        {events.length} Events
                    </div>
                </div>

                <div className="event-search">
                    <span>⌕</span>
                    <input
                        type="text"
                        placeholder="Search events by name..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />
                </div>

                {loading && (
                    <p className="loading-message">
                        Loading events and ticket availability...
                    </p>
                )}

                {error && (
                    <p className="error-message">{error}</p>
                )}

                {!loading && !error && filteredEvents.length === 0 && (
                    <div className="no-events">
                        <h3>No events found</h3>
                        <p>
                            {events.length === 0
                                ? 'No published events are available right now.'
                                : 'Try searching with another event name.'}
                        </p>
                    </div>
                )}

                <div className="event-grid">

                    {filteredEvents.map((event) => {

                        const categories =
                            ticketAvailability[event.slug] || [];

                        const totalAvailable = categories.reduce(
                            (total, category) =>
                                total + category.availableSeats,
                            0
                        );

                        const totalCapacity = categories.reduce(
                            (total, category) =>
                                total + category.totalCapacity,
                            0
                        );

                        const ticketsLoaded =
                            Object.prototype.hasOwnProperty.call(
                                ticketAvailability,
                                event.slug
                            );

                        return (
                            <article className="event-card" key={event.id}>

                                <div className="event-card-top">
                                    <span className="published-tag">
                                        UPCOMING EVENT
                                    </span>

                                    <span className="free-tag">
                                        FREE
                                    </span>
                                </div>

                                <h3>{event.title}</h3>

                                <p className="event-description">
                                    {event.description}
                                </p>

                                <div className="event-info">
                                    <p>
                                        📅 <strong>Start:</strong>{' '}
                                        {formatDate(event.startDateTime)}
                                    </p>

                                    <p>
                                        🏁 <strong>End:</strong>{' '}
                                        {formatDate(event.endDateTime)}
                                    </p>

                                    <p>
                                        📍 <strong>Venue:</strong>{' '}
                                        {event.venue}
                                    </p>
                                </div>

                                <div className="ticket-availability">

                                    <h4>🎟️ Ticket Availability</h4>

                                    {!ticketsLoaded ? (
                                        <p>Loading seat availability...</p>
                                    ) : categories.length === 0 ? (
                                        <p>Ticket information unavailable.</p>
                                    ) : (
                                        <>
                                            <div className="available-total">
                                                <span>Available Seats</span>
                                                <strong>{totalAvailable}</strong>
                                            </div>

                                            {categories.map((category) => (
                                                <div
                                                    className="category-availability"
                                                    key={category.id}
                                                >
                                                    <span>
                                                        {category.categoryName}
                                                    </span>

                                                    <strong>
                                                        {category.availableSeats}
                                                        {' / '}
                                                        {category.totalCapacity}
                                                    </strong>
                                                </div>
                                            ))}

                                            {totalAvailable === 0 && (
                                                <p className="sold-out-message">
                                                    All tickets are sold out.
                                                </p>
                                            )}
                                        </>
                                    )}

                                </div>

                                <button
                                    className="view-details-btn"
                                    onClick={() =>
                                        navigate(`/public/events/${event.slug}`)
                                    }
                                >
                                    View Details →
                                </button>

                            </article>
                        );
                    })}

                </div>

            </section>

            <footer className="public-footer">
                <div className="public-logo">
                    <span className="logo-icon">E</span>
                    <span>EventHub</span>
                </div>

                <p>© 2026 EventHub. All rights reserved.</p>
            </footer>

        </div>
    );
}

export default PublicHome;
