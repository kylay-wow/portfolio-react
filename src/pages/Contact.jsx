
import { useState } from 'react'

function Contact() {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        message: ''
    })

    const [isSubmitting, setIsSubmitting] = useState(false);

    const [submitError, setSubmitError] = useState('');

    const [errors, setErrors] = useState({})
    const [submitted, setSubmitted] = useState(false)

    function handleChange(e) {
        const { name, value } = e.target

        setFormData(prev => ({
            ...prev,
            [name]: value
        }))

        setErrors(prev => ({
            ...prev,
            [name]: ''
        }))

        setSubmitted(false)
    }

    function validateForm() {
        const newErrors = {}

        if (!formData.name.trim()) {
            newErrors.name = 'Please enter your name.'
        }

        if (!formData.email.trim()) {
            newErrors.email = 'Please enter your email.'
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
            newErrors.email = 'Please enter a valid email address.'
        }

        if (!formData.message.trim()) {
            newErrors.message = 'Please enter a message.'
        }

        return newErrors
    }

    const handleSubmit = async (e) => {
        e.preventDefault();

        const validationErrors = validateForm();
        setErrors(validationErrors);
        setSubmitError('');

        if (Object.keys(validationErrors).length !== 0) {
            return;
        }

        setIsSubmitting(true);

        try {
            const response = await fetch(
                `${import.meta.env.VITE_API_URL || 'http://localhost:3000'}/api/contact`,
                {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify(formData)
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message);
            }

            setSubmitted(data.message);
            setFormData({ name: '', email: '', message: '' });

        } catch (error) {
            setSubmitError(error.message || 'Something went wrong.');
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <footer className="footer" id='contact'>

            <div className="footer-main">
                <span className="section-number">05 — GET IN TOUCH</span>

                <h2>
                    LET'S MAKE<br />
                    <span className="lime-text">SOMETHING.</span>
                </h2>
            </div>

            <div className="contact-form">
                <h3>SEND ME A MESSAGE.</h3>

                <form onSubmit={handleSubmit} noValidate>
                    <label htmlFor="name">NAME</label>
                    <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Your name"
                    />
                    {errors.name && (
                        <p className="form-error">{errors.name}</p>
                    )}

                    <label htmlFor="email">EMAIL</label>
                    <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="Your email address"
                    />
                    {errors.email && (
                        <p className="form-error">{errors.email}</p>
                    )}

                    <label htmlFor="message">MESSAGE</label>
                    <textarea
                        id="message"
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        placeholder="Write your message here..."
                    />
                    {errors.message && (
                        <p className="form-error">{errors.message}</p>
                    )}

                    <button type="submit" disabled={isSubmitting}>
                        {isSubmitting ? 'Sending...' : 'Send Message'}
                    </button>
                </form>

                {submitError && <p className="error">{submitError}</p>}

                {submitted && (
                    <p className="success-message">
                        Backend response: {submitted}
                    </p>
                )}
            </div>

            <div className="footer-links">
                <a href="mailto:gankylie@gmail.com">EMAIL ↗</a>

                <a
                    href="https://www.linkedin.com/in/kylie-gan-3794373a5"
                    target="_blank"
                    rel="noopener noreferrer"
                >
                    LINKEDIN ↗
                </a>

                <a
                    href="https://github.com/kylay-wow"
                    target="_blank"
                    rel="noopener noreferrer"
                >
                    GITHUB ↗
                </a>
            </div>

            <div className="footer-bottom">
                <span>K.G — PERSONAL PORTFOLIO</span>
                <span>© 2026 KYLIE. ALL RIGHTS RESERVED.</span>
                <a href="#home">BACK TO TOP ↑</a>
            </div>

        </footer>
    )
}

export default Contact
