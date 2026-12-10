
import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import API from '../services/api';
import './PublicEvent.css';

function PublicEvent() {
    const { slug } = useParams();
    const navigate = useNavigate();

    const [event, setEvent] = useState(null);
    const [page, setPage] = useState(null);
    const [ticketCategories, setTicketCategories] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        const fetchEventDetails = async () => {
            setLoading(true);
            setError('');

            try {
                const response = await API.get(
                    `/api/public/events/${slug}`
                );
                setEvent(response.data);

                try {
                    const pageResponse = await API.get(
                        `/api/public/events/${slug}/page`
                    );
                    setPage(pageResponse.data);
                } catch {
                    setPage(null);
                }

                try {
                    const ticketResponse = await API.get(
                        `/api/public/events/${slug}/ticket-categories`
                    );
                    setTicketCategories(ticketResponse.data);
                } catch {
                    setTicketCategories([]);
                }
            } catch (error) {
                setError(
                    error.response?.data?.message ||
                    'Event not found or unavailable.'
                );
            } finally {
                setLoading(false);
            }
        };

        fetchEventDetails();
    }, [slug]);

    const formatDate = (dateValue) => {
        if (!dateValue) return 'Not available';

        const date = new Date(dateValue);

        if (Number.isNaN(date.getTime())) {
            return dateValue;
        }

        return date.toLocaleString('en-IN', {
            day: 'numeric',
            month: 'short',
            year: 'numeric',
            hour: 'numeric',
            minute: '2-digit'
        });
    };

    if (loading) {
        return (
            <div className="public-loading">
                <div className="loading-spinner"></div>
                <p>Loading event details...</p>
            </div>
        );
    }

    if (error || !event) {
        return (
            <div className="public-error-page">
                <div className="public-error-card">
                    <span className="error-icon">!</span>
                    <h2>Event Unavailable</h2>
                    <p>{error || 'Event not found.'}</p>
                    <button onClick={() => navigate('/')}>
                        Back to Home
                    </button>
                </div>
            </div>
        );
    }

    const primaryColor = page?.primaryColor || '#273c75';

    return (
        <div
            className="public-event-page"
            style={{ '--event-primary': primaryColor }}
        >
            <header className="public-navbar">
                <div
                    className="public-brand"
                    onClick={() => navigate('/')}
                >
                    <span className="public-brand-icon">E</span>
                    <span>EventHub</span>
                </div>

                <button
                    className="public-nav-button"
                    onClick={() => navigate('/')}
                >
                    Organizer Login
                </button>
            </header>

            <main>
                <section className="public-hero">
                    {page?.bannerImageUrl ? (
                        <img
                            className="public-hero-image"
                            src={page.bannerImageUrl}
                            alt="Event banner"
                        />
                    ) : (
                        <div className="public-hero-placeholder">
                            <span>EVENTHUB</span>
                            <h2>Discover. Connect. Experience.</h2>
                        </div>
                    )}

                    <div className="public-hero-overlay">
                        <span className="public-event-tag">
                            UPCOMING EVENT
                        </span>

                        <h1>{page?.headline || event.title}</h1>

                        <p>
                            {page?.subheadline ||
                                'Join us for an exciting experience.'}
                        </p>

                        <button
                            className="hero-register-button"
                            onClick={() =>
                                navigate(`/public/events/${slug}/register`)
                            }
                        >
                            Register Now <span>→</span>
                        </button>
                    </div>
                </section>

                <div className="public-content">
                    <section className="public-about-section">
                        <div className="public-section-heading">
                            <span>ABOUT THE EVENT</span>
                            <h2>Be part of something special</h2>
                        </div>

                        <p className="public-about-text">
                            {page?.about || event.description ||
                                'More information about this event will be available soon.'}
                        </p>
                    </section>

                    <section className="public-details-section">
                        <div className="public-section-heading">
                            <span>EVENT INFORMATION</span>
                            <h2>Event Details</h2>
                        </div>

                        <div className="public-details-grid">
                            <div className="public-detail-card">
                                <div className="public-detail-icon">📅</div>
                                <div>
                                    <span>START DATE</span>
                                    <h3>{formatDate(event.startDateTime)}</h3>
                                </div>
                            </div>

                            <div className="public-detail-card">
                                <div className="public-detail-icon">🏁</div>
                                <div>
                                    <span>END DATE</span>
                                    <h3>{formatDate(event.endDateTime)}</h3>
                                </div>
                            </div>

                            <div className="public-detail-card">
                                <div className="public-detail-icon">📍</div>
                                <div>
                                    <span>VENUE</span>
                                    <h3>{event.venue || 'Venue to be announced'}</h3>
                                </div>
                            </div>
                        </div>
                    </section>

                    <section className="public-tickets-section">
                        <div className="public-section-heading">
                            <span>RESERVE YOUR PLACE</span>
                            <h2>Choose Your Ticket</h2>
                            <p>All tickets are free. Select your preferred category.</p>
                        </div>

                        {ticketCategories.length === 0 ? (
                            <div className="public-empty-tickets">
                                <p>Ticket information is currently unavailable.</p>
                            </div>
                        ) : (
                            <div className="public-ticket-grid">
                                {ticketCategories.map((ticket) => (
                                    <div
                                        className="public-ticket-card"
                                        key={ticket.id}
                                    >
                                        <div className="ticket-card-top">
                                            <span className="ticket-label">
                                                FREE TICKET
                                            </span>
                                            <span className="ticket-icon">🎟️</span>
                                        </div>

                                        <h3>{ticket.categoryName}</h3>

                                        <div className="ticket-price">
                                            ₹0 <span>/ person</span>
                                        </div>

                                        <div className="ticket-availability">
                                            <span>Available seats</span>
                                            <strong>{ticket.availableSeats}</strong>
                                        </div>

                                        <button
                                            className="ticket-select-button"
                                            disabled={ticket.availableSeats <= 0}
                                            onClick={() =>
                                                navigate(`/public/events/${slug}/register`)
                                            }
                                        >
                                            {ticket.availableSeats <= 0
                                                ? 'Sold Out'
                                                : 'Register for This Ticket'}
                                        </button>
                                    </div>
                                ))}
                            </div>
                        )}
                    </section>

                    <section className="public-bottom-cta">
                        <div>
                            <span>DON'T MISS OUT</span>
                            <h2>Ready to join us?</h2>
                            <p>Complete your registration and reserve your place.</p>
                        </div>

                        <button
                            onClick={() =>
                                navigate(`/public/events/${slug}/register`)
                            }
                        >
                            Register Now →
                        </button>
                    </section>
                </div>
            </main>

            <footer className="public-footer">
                <div className="public-footer-brand">EventHub</div>
                <p>© 2026 EventHub. All rights reserved.</p>
            </footer>
        </div>
    );
}

export default PublicEvent;
