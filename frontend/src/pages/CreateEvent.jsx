
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import API from '../services/api';
import './CreateEvent.css';

function CreateEvent() {
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        title: '',
        description: '',
        venue: '',
        startDateTime: '',
        endDateTime: ''
    });

    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');

        if (new Date(formData.endDateTime) <= new Date(formData.startDateTime)) {
            setError('End date and time must be after the start date and time.');
            return;
        }

        setLoading(true);

        try {
            await API.post('/api/events', formData);

            alert('Event created successfully!');
            navigate('/my-events');

        } catch (error) {
            setError(
                error.response?.data?.message ||
                'Unable to create event. Please try again.'
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="create-event-page">

            <header className="create-event-navbar">
                <h2>EventHub</h2>

                <button onClick={() => navigate('/dashboard')}>
                    ← Dashboard
                </button>
            </header>

            <main className="create-event-main">

                <div className="create-event-heading">
                    <p>EVENT MANAGEMENT</p>
                    <h1>Create New Event</h1>
                    <span>
                        Add your event details and get ready to publish it.
                    </span>
                </div>

                <form className="create-event-form" onSubmit={handleSubmit}>

                    <div className="form-section-heading">
                        <h2>Basic Information</h2>
                        <p>Enter the main details of your event.</p>
                    </div>

                    <div className="create-field">
                        <label>Event Title *</label>
                        <input
                            type="text"
                            name="title"
                            value={formData.title}
                            onChange={handleChange}
                            placeholder="Example: Java Full Stack Development Workshop"
                            maxLength="200"
                            required
                        />
                    </div>

                    <div className="create-field">
                        <label>Description</label>
                        <textarea
                            name="description"
                            value={formData.description}
                            onChange={handleChange}
                            rows="4"
                            placeholder="Describe your event, activities and objectives..."
                        />
                    </div>

                    <div className="create-field">
                        <label>Venue</label>
                        <input
                            type="text"
                            name="venue"
                            value={formData.venue}
                            onChange={handleChange}
                            placeholder="Enter event location"
                        />
                    </div>

                    <div className="form-divider"></div>

                    <div className="form-section-heading">
                        <h2>Date and Time</h2>
                        <p>Choose when your event starts and ends.</p>
                    </div>

                    <div className="date-fields">

                        <div className="create-field">
                            <label>Start Date and Time *</label>
                            <input
                                type="datetime-local"
                                name="startDateTime"
                                value={formData.startDateTime}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="create-field">
                            <label>End Date and Time *</label>
                            <input
                                type="datetime-local"
                                name="endDateTime"
                                value={formData.endDateTime}
                                onChange={handleChange}
                                min={formData.startDateTime || undefined}
                                required
                            />
                        </div>

                    </div>

                    {error && (
                        <div className="create-event-error">
                            {error}
                        </div>
                    )}

                    <div className="create-event-actions">
                        <button
                            type="button"
                            className="cancel-event-button"
                            onClick={() => navigate('/my-events')}
                        >
                            Cancel
                        </button>

                        <button
                            type="submit"
                            className="save-event-button"
                            disabled={loading}
                        >
                            {loading ? 'Creating Event...' : 'Create Event →'}
                        </button>
                    </div>

                </form>

            </main>
        </div>
    );
}

export default CreateEvent;
