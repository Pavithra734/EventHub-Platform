
import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import API from '../services/api';
import './RegistrationFormBuilder.css';

function RegistrationFormBuilder() {
    const navigate = useNavigate();
    const { eventId } = useParams();

    const [fields, setFields] = useState([]);

    const [formData, setFormData] = useState({
        fieldLabel: '',
        fieldType: 'TEXT',
        required: true,
        options: '',
        displayOrder: 1
    });

    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const [fetching, setFetching] = useState(true);

    const fetchFields = async () => {
        try {
            const response = await API.get(
                `/api/events/${eventId}/registration-fields`
            );
            setFields(response.data);
            setError('');
        } catch (error) {
            setError(
                error.response?.data?.message ||
                'Unable to load registration fields.'
            );
        } finally {
            setFetching(false);
        }
    };

    useEffect(() => {
        fetchFields();
    }, [eventId]);

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;

        setFormData({
            ...formData,
            [name]: type === 'checkbox' ? checked : value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');

        if (!formData.fieldLabel.trim()) {
            setError('Enter a field label.');
            return;
        }

        if (
            (formData.fieldType === 'DROPDOWN' ||
                formData.fieldType === 'RADIO') &&
            !formData.options.trim()
        ) {
            setError('Enter options for this field.');
            return;
        }

        setLoading(true);

        try {
            await API.post(
                `/api/events/${eventId}/registration-fields`,
                {
                    ...formData,
                    fieldLabel: formData.fieldLabel.trim(),
                    displayOrder: Number(formData.displayOrder)
                }
            );

            alert('Registration field added successfully!');

            setFormData({
                fieldLabel: '',
                fieldType: 'TEXT',
                required: true,
                options: '',
                displayOrder: fields.length + 2
            });

            await fetchFields();

        } catch (error) {
            setError(
                error.response?.data?.message ||
                'Unable to add registration field.'
            );
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (fieldId) => {
        if (!window.confirm('Are you sure you want to delete this field?')) {
            return;
        }

        try {
            await API.delete(
                `/api/events/${eventId}/registration-fields/${fieldId}`
            );

            alert('Field deleted successfully!');
            await fetchFields();

        } catch (error) {
            alert(
                error.response?.data?.message ||
                'Unable to delete field.'
            );
        }
    };

    if (fetching) {
        return (
            <div className="registration-builder-loading">
                Loading registration fields...
            </div>
        );
    }

    return (
        <div className="registration-builder-page">

            <header className="registration-builder-navbar">
                <h2>EventHub</h2>

                <button onClick={() => navigate('/my-events')}>
                    ← My Events
                </button>
            </header>

            <main className="registration-builder-main">

                <section className="registration-builder-heading">
                    <p>EVENT MANAGEMENT</p>
                    <h1>Registration Form Builder</h1>
                    <span>
                        Customize the information you collect from participants.
                    </span>
                </section>

                <section className="registration-builder-form-card">

                    <div className="registration-section-heading">
                        <h2>Add Custom Field</h2>
                        <p>Create a question for your event registration form.</p>
                    </div>

                    <form onSubmit={handleSubmit}>

                        <div className="registration-field">
                            <label>Field Label *</label>
                            <input
                                type="text"
                                name="fieldLabel"
                                value={formData.fieldLabel}
                                onChange={handleChange}
                                placeholder="Example: College Name"
                                maxLength="150"
                                required
                            />
                        </div>

                        <div className="registration-field">
                            <label>Field Type *</label>
                            <select
                                name="fieldType"
                                value={formData.fieldType}
                                onChange={handleChange}
                            >
                                <option value="TEXT">Text</option>
                                <option value="EMAIL">Email</option>
                                <option value="NUMBER">Number</option>
                                <option value="DROPDOWN">Dropdown</option>
                                <option value="RADIO">Radio</option>
                            </select>
                        </div>

                        {(formData.fieldType === 'DROPDOWN' ||
                            formData.fieldType === 'RADIO') && (
                            <div className="registration-field">
                                <label>Options *</label>
                                <input
                                    type="text"
                                    name="options"
                                    value={formData.options}
                                    onChange={handleChange}
                                    placeholder="Beginner, Intermediate, Advanced"
                                    required
                                />
                                <small>Separate each option with a comma.</small>
                            </div>
                        )}

                        <div className="registration-form-grid">

                            <div className="registration-field">
                                <label>Display Order *</label>
                                <input
                                    type="number"
                                    name="displayOrder"
                                    min="1"
                                    value={formData.displayOrder}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <label className="required-toggle">
                                <input
                                    type="checkbox"
                                    name="required"
                                    checked={formData.required}
                                    onChange={handleChange}
                                />
                                <span>
                                    <strong>Required Field</strong>
                                    <small>Participants must answer this question.</small>
                                </span>
                            </label>

                        </div>

                        {error && (
                            <div className="registration-builder-error">
                                {error}
                            </div>
                        )}

                        <button
                            type="submit"
                            className="add-registration-field-button"
                            disabled={loading}
                        >
                            {loading ? 'Adding Field...' : '+ Add Field'}
                        </button>

                    </form>
                </section>

                <section className="existing-registration-fields">

                    <div className="registration-section-heading">
                        <h2>Existing Registration Fields</h2>
                        <p>
                            These custom questions will be used in your event form.
                        </p>
                    </div>

                    {fields.length === 0 ? (

                        <div className="registration-fields-empty">
                            <span>📝</span>
                            <h3>No custom fields yet</h3>
                            <p>Add your first custom registration question above.</p>
                        </div>

                    ) : (

                        <div className="registration-fields-list">

                            {fields.map((field) => (

                                <article
                                    className="registration-field-card"
                                    key={field.id}
                                >

                                    <div className="registration-field-card-top">
                                        <div>
                                            <span className="custom-field-icon">✎</span>
                                            <h3>{field.fieldLabel}</h3>
                                        </div>

                                        <span className="field-type-badge">
                                            {field.fieldType}
                                        </span>
                                    </div>

                                    <div className="registration-field-meta">
                                        <span>
                                            {field.required ? 'Required' : 'Optional'}
                                        </span>

                                        <span>Order: {field.displayOrder}</span>
                                    </div>

                                    {field.options && (
                                        <p className="registration-field-options">
                                            Options: {field.options}
                                        </p>
                                    )}

                                    <button
                                        className="delete-registration-field-button"
                                        onClick={() => handleDelete(field.id)}
                                    >
                                        Delete Field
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

export default RegistrationFormBuilder;
