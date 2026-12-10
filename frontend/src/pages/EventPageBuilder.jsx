
import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import API from '../services/api';
import './EventPageBuilder.css';

function EventPageBuilder() {

    const navigate = useNavigate();
    const { eventId } = useParams();

    const [formData, setFormData] = useState({
        headline: '',
        subheadline: '',
        about: '',
        bannerImageUrl: '',
        theme: 'MODERN',
        primaryColor: '#087e83'
    });

    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const [fetching, setFetching] = useState(true);
    const [saved, setSaved] = useState(false);

    // Load previously saved landing page
    useEffect(() => {

        const fetchEventPage = async () => {

            try {

                const response = await API.get(
                    `/api/events/${eventId}/page`
                );

                setFormData({
                    headline: response.data.headline || '',
                    subheadline: response.data.subheadline || '',
                    about: response.data.about || '',
                    bannerImageUrl: response.data.bannerImageUrl || '',
                    theme: response.data.theme || 'MODERN',
                    primaryColor: response.data.primaryColor || '#087e83'
                });

                setSaved(true);

            } catch (error) {

                // A new event may not have a saved landing page yet.
                if (error.response?.status !== 404) {
                    setError(
                        error.response?.data?.message ||
                        'Unable to load landing page details.'
                    );
                }

            } finally {
                setFetching(false);
            }
        };

        fetchEventPage();

    }, [eventId]);

    const handleChange = (e) => {

        const { name, value } = e.target;

        setFormData(previous => ({
            ...previous,
            [name]: value
        }));
    };

    const handleSubmit = async (e) => {

        e.preventDefault();
        setError('');

        if (!formData.headline.trim()) {
            setError('Please enter an event headline.');
            return;
        }

        setLoading(true);

        try {

            await API.put(
                `/api/events/${eventId}/page`,
                formData
            );

            setSaved(true);
            alert('Event landing page saved successfully!');

            navigate('/my-events');

        } catch (error) {

            setError(
                error.response?.data?.message ||
                'Unable to save event landing page.'
            );

        } finally {
            setLoading(false);
        }
    };

    if (fetching) {
        return (
            <div className="page-builder-loading">
                <div className="page-builder-spinner"></div>
                <p>Loading landing page builder...</p>
            </div>
        );
    }

    return (

        <div className="page-builder-page">

            {/* Header */}

            <header className="page-builder-navbar">

                <div className="page-builder-brand">
                    <span className="page-builder-brand-icon">E</span>
                    <span>EventHub</span>
                </div>

                <button
                    type="button"
                    className="page-builder-back"
                    onClick={() => navigate('/my-events')}
                >
                    ← Back to My Events
                </button>

            </header>

            {/* Main content */}

            <main className="page-builder-container">

                <div className="page-builder-heading">

                    <div>
                        <span className="page-builder-eyebrow">
                            EVENT CUSTOMIZATION
                        </span>

                        <h1>Landing Page Builder</h1>

                        <p>
                            Create a professional event page and customize
                            how participants discover your event.
                        </p>
                    </div>

                    <span className="page-builder-status">
                        {saved ? 'Previously Saved' : 'New Page'}
                    </span>

                </div>

                <div className="page-builder-layout">

                    {/* Editor form */}

                    <section className="page-builder-card">

                        <div className="page-builder-card-heading">
                            <div>
                                <h2>Page Content</h2>
                                <p>Enter the information displayed on your public event page.</p>
                            </div>
                        </div>

                        <form onSubmit={handleSubmit}>

                            <div className="page-builder-field">

                                <label htmlFor="headline">
                                    Event Headline <span>*</span>
                                </label>

                                <input
                                    id="headline"
                                    type="text"
                                    name="headline"
                                    value={formData.headline}
                                    onChange={handleChange}
                                    placeholder="e.g. Learn Java Full Stack Development"
                                    maxLength="200"
                                    required
                                />

                                <small>
                                    Main heading displayed on your event page.
                                </small>

                            </div>

                            <div className="page-builder-field">

                                <label htmlFor="subheadline">
                                    Subheadline
                                </label>

                                <input
                                    id="subheadline"
                                    type="text"
                                    name="subheadline"
                                    value={formData.subheadline}
                                    onChange={handleChange}
                                    placeholder="Add a short description of your event"
                                    maxLength="255"
                                />

                            </div>

                            <div className="page-builder-field">

                                <label htmlFor="about">
                                    About the Event
                                </label>

                                <textarea
                                    id="about"
                                    name="about"
                                    value={formData.about}
                                    onChange={handleChange}
                                    rows="5"
                                    placeholder="Tell participants what your event is about..."
                                />

                                <small>
                                    Describe the event, its purpose and what participants can expect.
                                </small>

                            </div>

                            <div className="page-builder-field">

                                <label htmlFor="bannerImageUrl">
                                    Banner Image URL
                                </label>

                                <input
                                    id="bannerImageUrl"
                                    type="url"
                                    name="bannerImageUrl"
                                    value={formData.bannerImageUrl}
                                    onChange={handleChange}
                                    placeholder="https://example.com/banner.jpg"
                                />

                                <small>
                                    Add an image URL to display a custom event banner.
                                </small>

                            </div>

                            <div className="page-builder-divider"></div>

                            <div className="page-builder-card-heading">
                                <div>
                                    <h2>Appearance</h2>
                                    <p>Choose the visual style of your event page.</p>
                                </div>
                            </div>

                            <div className="page-builder-field">

                                <label htmlFor="theme">
                                    Page Theme
                                </label>

                                <select
                                    id="theme"
                                    name="theme"
                                    value={formData.theme}
                                    onChange={handleChange}
                                >
                                    <option value="MODERN">Modern</option>
                                    <option value="CLASSIC">Classic</option>
                                    <option value="MINIMAL">Minimal</option>
                                </select>

                            </div>

                            <div className="page-builder-field">

                                <label htmlFor="primaryColor">
                                    Primary Brand Color
                                </label>

                                <div className="page-builder-color-row">

                                    <input
                                        id="primaryColor"
                                        type="color"
                                        name="primaryColor"
                                        value={formData.primaryColor}
                                        onChange={handleChange}
                                    />

                                    <span>{formData.primaryColor.toUpperCase()}</span>

                                </div>

                                <small>
                                    This color is used for buttons and page accents.
                                </small>

                            </div>

                            {error && (
                                <div className="page-builder-error">
                                    {error}
                                </div>
                            )}

                            <div className="page-builder-actions">

                                <button
                                    type="button"
                                    className="page-builder-cancel"
                                    onClick={() => navigate('/my-events')}
                                    disabled={loading}
                                >
                                    Cancel
                                </button>

                                <button
                                    type="submit"
                                    className="page-builder-save"
                                    disabled={loading}
                                >
                                    {loading ? 'Saving...' : 'Save Landing Page'}
                                </button>

                            </div>

                        </form>

                    </section>

                    {/* Live appearance preview */}

                    <aside className="page-builder-preview">

                        <div className="page-builder-preview-heading">
                            <h2>Appearance Preview</h2>
                            <span>LIVE PREVIEW</span>
                        </div>

                        <div className="page-builder-preview-card">

                            <div
                                className="page-builder-preview-banner"
                                style={{
                                    backgroundColor: formData.primaryColor,
                                    backgroundImage: formData.bannerImageUrl
                                        ? `linear-gradient(rgba(15,25,45,0.65), rgba(15,25,45,0.65)), url("${formData.bannerImageUrl}")`
                                        : 'none'
                                }}
                            >

                                <span>UPCOMING EVENT</span>

                                <h3>
                                    {formData.headline ||
                                        'Your Event Headline'}
                                </h3>

                                <p>
                                    {formData.subheadline ||
                                        'Your event subheadline will appear here.'}
                                </p>

                            </div>

                            <div className="page-builder-preview-about">

                                <span>ABOUT THE EVENT</span>

                                <h3>Be part of something special</h3>

                                <p>
                                    {formData.about ||
                                        'Your event description will appear here.'}
                                </p>

                                <button
                                    type="button"
                                    style={{
                                        backgroundColor: formData.primaryColor
                                    }}
                                >
                                    Register Now →
                                </button>

                            </div>

                        </div>

                        <p className="page-builder-preview-note">
                            This is a simplified preview of your public event page.
                        </p>

                    </aside>

                </div>

            </main>

        </div>
    );
}

export default EventPageBuilder;
