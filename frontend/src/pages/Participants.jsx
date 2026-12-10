
import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import API from '../services/api';
import './Participants.css';

function Participants() {
    const { eventId } = useParams();
    const navigate = useNavigate();

    const [participants, setParticipants] = useState([]);
    const [categories, setCategories] = useState([]);
    const [keyword, setKeyword] = useState('');
    const [categoryId, setCategoryId] = useState('');
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    const fetchParticipants = async (
        searchKeyword = keyword,
        selectedCategory = categoryId
    ) => {
        setLoading(true);
        setError('');

        try {
            let response;

            if (searchKeyword.trim()) {
                response = await API.get(
                    `/api/events/${eventId}/participants/search`,
                    { params: { keyword: searchKeyword.trim() } }
                );
            } else if (selectedCategory) {
                response = await API.get(
                    `/api/events/${eventId}/participants/filter`,
                    { params: { ticketCategoryId: selectedCategory } }
                );
            } else {
                response = await API.get(
                    `/api/events/${eventId}/participants`
                );
            }

            setParticipants(response.data);
        } catch (error) {
            setError(
                error.response?.data?.message ||
                'Unable to load participants.'
            );
            setParticipants([]);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        const initialize = async () => {
            try {
                const response = await API.get(
                    `/api/events/${eventId}/ticket-categories`
                );
                setCategories(response.data);
            } catch (error) {
                console.error('Unable to load ticket categories:', error);
            }

            await fetchParticipants('', '');
        };

        initialize();
    }, [eventId]);

    const handleSearch = (e) => {
        e.preventDefault();
        setCategoryId('');
        fetchParticipants(keyword, '');
    };

    const handleCategoryChange = (e) => {
        const selectedCategory = e.target.value;
        setCategoryId(selectedCategory);
        setKeyword('');
        fetchParticipants('', selectedCategory);
    };

    const handleReset = () => {
        setKeyword('');
        setCategoryId('');
        fetchParticipants('', '');
    };

    const handleCancel = async (participantId) => {
        const confirmed = window.confirm(
            'Are you sure you want to cancel this registration?'
        );

        if (!confirmed) return;

        try {
            await API.delete(
                `/api/events/${eventId}/participants/${participantId}`
            );

            await fetchParticipants();
            alert('Registration cancelled successfully!');
        } catch (error) {
            alert(
                error.response?.data?.message ||
                'Unable to cancel registration.'
            );
        }
    };

    const handleExport = async () => {
        try {
            const response = await API.get(
                `/api/events/${eventId}/participants/export`,
                { responseType: 'blob' }
            );

            const url = window.URL.createObjectURL(
                new Blob([response.data], { type: 'text/csv' })
            );

            const link = document.createElement('a');
            link.href = url;
            link.download = `event-${eventId}-participants.csv`;
            document.body.appendChild(link);
            link.click();
            link.remove();

            window.URL.revokeObjectURL(url);
        } catch (error) {
            alert('Unable to export participants.');
        }
    };

    const confirmedCount = participants.filter(
        (p) => p.registrationStatus === 'CONFIRMED'
    ).length;

    const cancelledCount = participants.filter(
        (p) => p.registrationStatus === 'CANCELLED'
    ).length;

    return (
        <div className="participants-page">

            <header className="participants-header">
                <div className="participants-brand">
                    <span className="participants-brand-icon">E</span>
                    <span>EventHub</span>
                </div>

                <button
                    className="participants-back-button"
                    onClick={() => navigate('/my-events')}
                >
                    ← Back to My Events
                </button>
            </header>

            <main className="participants-container">

                <div className="participants-page-heading">
                    <div>
                        <span className="participants-eyebrow">
                            EVENT MANAGEMENT
                        </span>
                        <h1>Participant Management</h1>
                        <p>
                            View, search and manage registrations for your event.
                        </p>
                    </div>

                    <button
                        className="participants-export-button"
                        onClick={handleExport}
                    >
                        ↓ Export CSV
                    </button>
                </div>

                <section className="participants-stats">

                    <div className="participant-stat-card">
                        <div className="participant-stat-icon total-icon">♙</div>
                        <div>
                            <span>Total Registrations</span>
                            <h2>{participants.length}</h2>
                        </div>
                    </div>

                    <div className="participant-stat-card">
                        <div className="participant-stat-icon confirmed-icon">✓</div>
                        <div>
                            <span>Confirmed</span>
                            <h2>{confirmedCount}</h2>
                        </div>
                    </div>

                    <div className="participant-stat-card">
                        <div className="participant-stat-icon cancelled-icon">×</div>
                        <div>
                            <span>Cancelled</span>
                            <h2>{cancelledCount}</h2>
                        </div>
                    </div>

                </section>

                <section className="participants-content-card">

                    <div className="participants-content-heading">
                        <div>
                            <h2>Registered Participants</h2>
                            <p>Manage the people registered for this event.</p>
                        </div>

                        <span className="participants-count">
                            {participants.length} records
                        </span>
                    </div>

                    <form
                        className="participants-filters"
                        onSubmit={handleSearch}
                    >
                        <div className="participants-search-box">
                            <span>⌕</span>
                            <input
                                type="text"
                                placeholder="Search by name or email..."
                                value={keyword}
                                onChange={(e) => setKeyword(e.target.value)}
                            />
                        </div>

                        <select
                            value={categoryId}
                            onChange={handleCategoryChange}
                        >
                            <option value="">All Ticket Categories</option>

                            {categories.map((category) => (
                                <option
                                    key={category.id}
                                    value={category.id}
                                >
                                    {category.categoryName}
                                </option>
                            ))}
                        </select>

                        <button
                            type="submit"
                            className="participants-search-button"
                        >
                            Search
                        </button>

                        <button
                            type="button"
                            className="participants-reset-button"
                            onClick={handleReset}
                        >
                            Reset
                        </button>
                    </form>

                    {error && (
                        <div className="participants-error">
                            {error}
                        </div>
                    )}

                    {loading ? (
                        <div className="participants-loading">
                            <div className="participants-spinner"></div>
                            <p>Loading participants...</p>
                        </div>
                    ) : participants.length === 0 ? (
                        <div className="participants-empty">
                            <div>♙</div>
                            <h3>No participants found</h3>
                            <p>
                                Registrations will appear here when people
                                register for your event.
                            </p>
                        </div>
                    ) : (
                        <div className="participants-table-wrapper">
                            <table className="participants-table">
                                <thead>
                                    <tr>
                                        <th>ID</th>
                                        <th>Participant</th>
                                        <th>Email Address</th>
                                        <th>Phone Number</th>
                                        <th>Ticket Category</th>
                                        <th>Status</th>
                                        <th>Action</th>
                                    </tr>
                                </thead>

                                <tbody>
                                    {participants.map((participant) => (
                                        <tr key={participant.id}>
                                            <td>#{participant.id}</td>

                                            <td className="participant-name">
                                                {participant.fullName}
                                            </td>

                                            <td>{participant.email}</td>

                                            <td>{participant.phoneNumber}</td>

                                            <td>
                                                <span className="participant-ticket">
                                                    {participant.ticketCategoryName}
                                                </span>
                                            </td>

                                            <td>
                                                <span
                                                    className={`participant-status ${
                                                        participant.registrationStatus === 'CONFIRMED'
                                                            ? 'status-confirmed'
                                                            : 'status-cancelled'
                                                    }`}
                                                >
                                                    {participant.registrationStatus}
                                                </span>
                                            </td>

                                            <td>
                                                {participant.registrationStatus === 'CONFIRMED' ? (
                                                    <button
                                                        className="participant-cancel-button"
                                                        onClick={() =>
                                                            handleCancel(participant.id)
                                                        }
                                                    >
                                                        Cancel
                                                    </button>
                                                ) : (
                                                    <span className="participant-no-action">
                                                        —
                                                    </span>
                                                )}
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}

                </section>

            </main>

            <footer className="participants-footer">
                © {new Date().getFullYear()} EventHub. All rights reserved.
            </footer>

        </div>
    );
}

export default Participants;
