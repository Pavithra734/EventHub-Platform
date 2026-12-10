
import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import API from '../services/api';
import './ParticipantRegistration.css';

function ParticipantRegistration() {
    const { slug } = useParams();
    const navigate = useNavigate();

    const [event, setEvent] = useState(null);
    const [categories, setCategories] = useState([]);
    const [fields, setFields] = useState([]);

    const [formData, setFormData] = useState({
        fullName: '',
        email: '',
        phoneNumber: '',
        ticketCategoryId: '',
        customResponses: {}
    });

    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');

    useEffect(() => {
        const fetchRegistrationDetails = async () => {
            try {
                const eventResponse = await API.get(
                    `/api/public/events/${slug}`
                );
                setEvent(eventResponse.data);

                const categoryResponse = await API.get(
                    `/api/public/events/${slug}/ticket-categories`
                );
                setCategories(categoryResponse.data);

                try {
                    const fieldResponse = await API.get(
                        `/api/public/events/${slug}/registration-fields`
                    );
                    setFields(fieldResponse.data);
                } catch (fieldError) {
                    console.warn(
                        'Custom registration fields unavailable:',
                        fieldError
                    );
                    setFields([]);
                }

            } catch (error) {
                setError(
                    error.response?.data?.message ||
                    'Unable to load event details. Please try again.'
                );
            } finally {
                setLoading(false);
            }
        };

        fetchRegistrationDetails();
    }, [slug]);

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData((previous) => ({
            ...previous,
            [name]: value
        }));
    };

    const handleCustomChange = (fieldId, value) => {
        setFormData((previous) => ({
            ...previous,
            customResponses: {
                ...previous.customResponses,
                [fieldId]: value
            }
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        setError('');
        setSuccess('');

        if (!formData.ticketCategoryId) {
            setError('Please select a ticket category.');
            return;
        }

        setSubmitting(true);

        try {
            await API.post(
                `/api/public/events/${slug}/registrations`,
                {
                    fullName: formData.fullName,
                    email: formData.email,
                    phoneNumber: formData.phoneNumber,
                    ticketCategoryId: Number(formData.ticketCategoryId),
                    customResponses: JSON.stringify(
                        formData.customResponses
                    )
                }
            );

            setSuccess(
                'Registration successful! Redirecting to EventHub homepage...'
            );

            // Redirect to public homepage after successful registration
            navigate('/');

        } catch (error) {
            setError(
                error.response?.data?.message ||
                'Registration failed. Please try again.'
            );
        } finally {
            setSubmitting(false);
        }
    };

    if (loading) {
        return (
            <div className="registration-loading">
                <div className="registration-spinner"></div>
                <p>Loading registration form...</p>
            </div>
        );
    }

    if (!event) {
        return (
            <div className="registration-error-page">
                <h2>Unable to load event</h2>
                <p>{error || 'This event may not be available.'}</p>
                <button onClick={() => navigate('/')}>
                    Go to Home
                </button>
            </div>
        );
    }

    return (
        <div className="registration-page">

            <header className="registration-header">
                <div
                    className="registration-brand"
                    onClick={() => navigate('/')}
                >
                    <span className="registration-brand-icon">E</span>
                    <span>EventHub</span>
                </div>

                <button
                    type="button"
                    className="registration-back-link"
                    onClick={() => navigate(`/public/events/${slug}`)}
                >
                    Back to Event
                </button>
            </header>

            <main className="registration-container">

                <section className="registration-event-info">
                    <span className="registration-tag">
                        EVENT REGISTRATION
                    </span>

                    <h1>{event.title}</h1>

                    <p>{event.description}</p>

                    <div className="registration-info-note">
                        <span>✓</span>
                        Complete the form below to reserve your free ticket.
                    </div>
                </section>

                <section className="registration-card">

                    <div className="registration-card-heading">
                        <h2>Complete Your Registration</h2>
                        <p>
                            Enter your details to secure your place at this event.
                        </p>
                    </div>

                    {success && (
                        <div className="registration-alert success-alert">
                            <span>✓</span>
                            <p>{success}</p>
                        </div>
                    )}

                    {error && (
                        <div className="registration-alert error-alert">
                            <span>!</span>
                            <p>{error}</p>
                        </div>
                    )}

                    <form onSubmit={handleSubmit}>

                        <div className="registration-section-title">
                            <span>01</span>
                            <h3>Personal Information</h3>
                        </div>

                        <div className="registration-form-group">
                            <label htmlFor="fullName">
                                Full Name <span>*</span>
                            </label>

                            <input
                                id="fullName"
                                type="text"
                                name="fullName"
                                placeholder="Enter your full name"
                                value={formData.fullName}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="registration-form-row">

                            <div className="registration-form-group">
                                <label htmlFor="email">
                                    Email Address <span>*</span>
                                </label>

                                <input
                                    id="email"
                                    type="email"
                                    name="email"
                                    placeholder="example@email.com"
                                    value={formData.email}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <div className="registration-form-group">
                                <label htmlFor="phoneNumber">
                                    Phone Number <span>*</span>
                                </label>

                                <input
                                    id="phoneNumber"
                                    type="tel"
                                    name="phoneNumber"
                                    placeholder="Enter phone number"
                                    value={formData.phoneNumber}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                        </div>

                        <div className="registration-section-title">
                            <span>02</span>
                            <h3>Ticket Selection</h3>
                        </div>

                        <div className="registration-form-group">
                            <label htmlFor="ticketCategoryId">
                                Choose Ticket Category <span>*</span>
                            </label>

                            <select
                                id="ticketCategoryId"
                                name="ticketCategoryId"
                                value={formData.ticketCategoryId}
                                onChange={handleChange}
                                required
                            >
                                <option value="">
                                    Select a ticket category
                                </option>

                                {categories.map((category) => (
                                    <option
                                        key={category.id}
                                        value={category.id}
                                        disabled={category.availableSeats <= 0}
                                    >
                                        {category.categoryName} - Free
                                        ({category.availableSeats} seats available)
                                    </option>
                                ))}
                            </select>

                            {categories.length === 0 && (
                                <small className="registration-hint">
                                    No ticket categories are available.
                                </small>
                            )}
                        </div>

                        {fields.length > 0 && (
                            <>
                                <div className="registration-section-title">
                                    <span>03</span>
                                    <h3>Additional Information</h3>
                                </div>

                                {fields.map((field) => (
                                    <div
                                        key={field.id}
                                        className="registration-form-group"
                                    >
                                        <label>
                                            {field.fieldLabel}
                                            {field.required && <span> *</span>}
                                        </label>

                                        {field.fieldType === 'DROPDOWN' ? (
                                            <select
                                                value={
                                                    formData.customResponses[field.id] || ''
                                                }
                                                onChange={(e) =>
                                                    handleCustomChange(
                                                        field.id,
                                                        e.target.value
                                                    )
                                                }
                                                required={field.required}
                                            >
                                                <option value="">
                                                    Select an option
                                                </option>

                                                {(field.options || '')
                                                    .split(',')
                                                    .filter(Boolean)
                                                    .map((option) => (
                                                        <option
                                                            key={option.trim()}
                                                            value={option.trim()}
                                                        >
                                                            {option.trim()}
                                                        </option>
                                                    ))}
                                            </select>

                                        ) : field.fieldType === 'RADIO' ? (
                                            <div className="registration-radio-group">
                                                {(field.options || '')
                                                    .split(',')
                                                    .filter(Boolean)
                                                    .map((option) => (
                                                        <label
                                                            key={option.trim()}
                                                            className="registration-radio-option"
                                                        >
                                                            <input
                                                                type="radio"
                                                                name={`custom-${field.id}`}
                                                                value={option.trim()}
                                                                checked={
                                                                    formData.customResponses[field.id] === option.trim()
                                                                }
                                                                onChange={(e) =>
                                                                    handleCustomChange(
                                                                        field.id,
                                                                        e.target.value
                                                                    )
                                                                }
                                                                required={field.required}
                                                            />
                                                            {option.trim()}
                                                        </label>
                                                    ))}
                                            </div>

                                        ) : (
                                            <input
                                                type={
                                                    field.fieldType === 'EMAIL'
                                                        ? 'email'
                                                        : field.fieldType === 'NUMBER'
                                                            ? 'number'
                                                            : 'text'
                                                }
                                                value={
                                                    formData.customResponses[field.id] || ''
                                                }
                                                placeholder={`Enter ${field.fieldLabel.toLowerCase()}`}
                                                onChange={(e) =>
                                                    handleCustomChange(
                                                        field.id,
                                                        e.target.value
                                                    )
                                                }
                                                required={field.required}
                                            />
                                        )}
                                    </div>
                                ))}
                            </>
                        )}

                        <div className="registration-submit-area">

                            <div className="registration-free-note">
                                <span>₹</span>
                                <div>
                                    <strong>Free Registration</strong>
                                    <small>No payment required</small>
                                </div>
                            </div>

                            <button
                                type="submit"
                                className="registration-submit-button"
                                disabled={
                                    submitting ||
                                    categories.length === 0 ||
                                    categories.every(
                                        (category) => category.availableSeats <= 0
                                    )
                                }
                            >
                                {submitting
                                    ? 'Registering...'
                                    : 'Complete Registration'}
                                {!submitting && <span> →</span>}
                            </button>

                        </div>

                        <p className="registration-footer-note">
                            By registering, you confirm that the information
                            provided is correct.
                        </p>

                    </form>
                </section>

            </main>

            <footer className="registration-footer">
                © {new Date().getFullYear()} EventHub. All rights reserved.
            </footer>

        </div>
    );
}

export default ParticipantRegistration;
