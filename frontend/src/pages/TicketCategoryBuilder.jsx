
import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import API from '../services/api';
import './TicketCategoryBuilder.css';

function TicketCategoryBuilder() {
    const { eventId } = useParams();
    const navigate = useNavigate();

    const [categories, setCategories] = useState([]);
    const [formData, setFormData] = useState({
        categoryName: '',
        price: 0,
        totalCapacity: ''
    });
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState('');

    const fetchCategories = async () => {
        try {
            const response = await API.get(
                `/api/events/${eventId}/ticket-categories`
            );
            setCategories(response.data);
            setError('');
        } catch (error) {
            setError(
                error.response?.data?.message ||
                'Unable to load ticket categories.'
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchCategories();
    }, [eventId]);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');

        if (!formData.categoryName.trim()) {
            setError('Enter a category name.');
            return;
        }

        if (!formData.totalCapacity || Number(formData.totalCapacity) <= 0) {
            setError('Capacity must be greater than zero.');
            return;
        }

        setSaving(true);

        try {
            await API.post(
                `/api/events/${eventId}/ticket-categories`,
                {
                    categoryName: formData.categoryName.trim(),
                    price: 0,
                    totalCapacity: Number(formData.totalCapacity)
                }
            );

            alert('Ticket category added successfully!');

            setFormData({
                categoryName: '',
                price: 0,
                totalCapacity: ''
            });

            await fetchCategories();

        } catch (error) {
            setError(
                error.response?.data?.message ||
                'Unable to add ticket category.'
            );
        } finally {
            setSaving(false);
        }
    };

    const handleDelete = async (categoryId) => {
        if (!window.confirm('Are you sure you want to delete this category?')) {
            return;
        }

        try {
            await API.delete(
                `/api/events/${eventId}/ticket-categories/${categoryId}`
            );

            alert('Ticket category deleted successfully!');
            await fetchCategories();

        } catch (error) {
            alert(
                error.response?.data?.message ||
                'Unable to delete ticket category.'
            );
        }
    };

    if (loading) {
        return (
            <div className="ticket-loading">
                Loading ticket categories...
            </div>
        );
    }

    const totalCapacity = categories.reduce(
        (sum, category) => sum + category.totalCapacity, 0
    );

    const bookedSeats = categories.reduce(
        (sum, category) => sum + category.bookedSeats, 0
    );

    const availableSeats = categories.reduce(
        (sum, category) => sum + category.availableSeats, 0
    );

    return (
        <div className="ticket-page">

            <header className="ticket-navbar">
                <h2>EventHub</h2>

                <button onClick={() => navigate('/my-events')}>
                    ← My Events
                </button>
            </header>

            <main className="ticket-main">

                <section className="ticket-heading">
                    <p className="ticket-label">EVENT MANAGEMENT</p>
                    <h1>Ticket Category Builder</h1>
                    <p>
                        Create free ticket categories and manage your event capacity.
                    </p>
                </section>

                <section className="capacity-overview">

                    <div className="capacity-card">
                        <span>Total Capacity</span>
                        <h2>{totalCapacity}</h2>
                    </div>

                    <div className="capacity-card">
                        <span>Booked Seats</span>
                        <h2>{bookedSeats}</h2>
                    </div>

                    <div className="capacity-card">
                        <span>Available Seats</span>
                        <h2>{availableSeats}</h2>
                    </div>

                </section>

                <section className="ticket-form-card">

                    <div className="ticket-section-heading">
                        <h2>Add Ticket Category</h2>
                        <p>Define a ticket type and its seat capacity.</p>
                    </div>

                    <form onSubmit={handleSubmit}>

                        <div className="ticket-field">
                            <label>Category Name *</label>
                            <input
                                type="text"
                                name="categoryName"
                                value={formData.categoryName}
                                onChange={handleChange}
                                placeholder="Example: General, VIP, Student"
                                maxLength="100"
                                required
                            />
                        </div>

                        <div className="ticket-form-grid">

                            <div className="ticket-field">
                                <label>Ticket Price</label>
                                <input
                                    type="text"
                                    value="Free"
                                    readOnly
                                    className="free-ticket-input"
                                />
                                <small>All event registrations are free.</small>
                            </div>

                            <div className="ticket-field">
                                <label>Total Capacity *</label>
                                <input
                                    type="number"
                                    name="totalCapacity"
                                    value={formData.totalCapacity}
                                    onChange={handleChange}
                                    placeholder="Example: 100"
                                    min="1"
                                    required
                                />
                            </div>

                        </div>

                        {error && (
                            <div className="ticket-error">{error}</div>
                        )}

                        <button
                            type="submit"
                            className="add-category-button"
                            disabled={saving}
                        >
                            {saving ? 'Adding Category...' : '+ Add Ticket Category'}
                        </button>

                    </form>
                </section>

                <section className="existing-tickets">

                    <div className="ticket-section-heading">
                        <h2>Existing Ticket Categories</h2>
                        <p>View ticket availability and manage categories.</p>
                    </div>

                    {categories.length === 0 ? (

                        <div className="ticket-empty">
                            <span>🎟️</span>
                            <h3>No ticket categories yet</h3>
                            <p>Add your first ticket category above.</p>
                        </div>

                    ) : (

                        <div className="ticket-category-grid">

                            {categories.map((category) => (

                                <article className="ticket-category-card" key={category.id}>

                                    <div className="category-card-heading">
                                        <div>
                                            <span className="category-icon">🎟️</span>
                                            <h3>{category.categoryName}</h3>
                                        </div>

                                        <span className="free-badge">FREE</span>
                                    </div>

                                    <div className="category-capacity">

                                        <div>
                                            <span>Total Capacity</span>
                                            <strong>{category.totalCapacity}</strong>
                                        </div>

                                        <div>
                                            <span>Booked</span>
                                            <strong>{category.bookedSeats}</strong>
                                        </div>

                                        <div>
                                            <span>Available</span>
                                            <strong>{category.availableSeats}</strong>
                                        </div>

                                    </div>

                                    <div className="capacity-progress">
                                        <div
                                            className="capacity-progress-fill"
                                            style={{
                                                width: `${
                                                    category.totalCapacity > 0
                                                        ? (category.bookedSeats / category.totalCapacity) * 100
                                                        : 0
                                                }%`
                                            }}
                                        />
                                    </div>

                                    <p className="capacity-caption">
                                        {category.bookedSeats} of {category.totalCapacity} seats booked
                                    </p>

                                    <button
                                        className="delete-category-button"
                                        onClick={() => handleDelete(category.id)}
                                    >
                                        Delete Category
                                    </button>

                                </article>

                            ))}

                        </div>

                    )}

                </section>

            </main>
        </div>
    );
}

export default TicketCategoryBuilder;
