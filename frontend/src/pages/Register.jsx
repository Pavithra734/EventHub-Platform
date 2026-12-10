
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import API from '../services/api';
import './Auth.css';

function Register() {

    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        organizationName: '',
        email: '',
        password: '',
        contactNumber: ''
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
        setLoading(true);

        try {
            await API.post(
                '/api/organizations/register',
                formData
            );

            alert('Organization registered successfully! Please sign in.');

            navigate('/');

        } catch (error) {
            const errorData = error.response?.data;

            setError(
                errorData?.message ||
                errorData?.email ||
                errorData?.password ||
                'Registration failed. Please try again.'
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="auth-container">

            <div className="auth-card">

                <h1>EventHub</h1>

                <p className="auth-subtitle">
                    Create your organization account and start managing events.
                </p>

                <form onSubmit={handleSubmit}>

                    <label>Organization Name</label>

                    <input
                        type="text"
                        name="organizationName"
                        placeholder="Enter organization name"
                        value={formData.organizationName}
                        onChange={handleChange}
                        required
                    />

                    <label>Email Address</label>

                    <input
                        type="email"
                        name="email"
                        placeholder="Enter your email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                    />

                    <label>Password</label>

                    <input
                        type="password"
                        name="password"
                        placeholder="Minimum 8 characters"
                        value={formData.password}
                        onChange={handleChange}
                        minLength={8}
                        required
                    />

                    <label>Contact Number</label>

                    <input
                        type="tel"
                        name="contactNumber"
                        placeholder="Enter contact number"
                        value={formData.contactNumber}
                        onChange={handleChange}
                    />

                    {error && (
                        <p className="auth-error">{error}</p>
                    )}

                    <button type="submit" disabled={loading}>
                        {loading ? 'Creating Account...' : 'Create Account'}
                    </button>

                </form>

                <p className="auth-footer">
                    Already have an account?{' '}
                    <Link to="/">Sign In</Link>
                </p>

            </div>

        </div>
    );
}

export default Register;
