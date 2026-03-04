'use client';

import { useState } from 'react';

export default function ContactPage() {
    const [formState, setFormState] = useState<'idle' | 'success' | 'loading'>('idle');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setFormState('loading');
        setTimeout(() => {
            setFormState('success');
        }, 1500);
    };

    return (
        <div className="contact-page container section-padding">
            <header className="page-header">
                <h1>Get in Touch</h1>
                <p>Whether you have a question about a recipe, a partnership inquiry, or just want to share your baking results, we &apos; we &apos; love to hear from you.</p>
            </header>

            <div className="contact-grid">
                <div className="contact-info">
                    <div className="info-item">
                        <h3>Email Our Studio</h3>
                        <p>hello@petalsandflour.studio</p>
                    </div>
                    <div className="info-item">
                        <h3>Partnership Inquiries</h3>
                        <p>partners@petalsandflour.studio</p>
                    </div>
                    <div className="info-item">
                        <h3>Social Hub</h3>
                        <p>Find us on Instagram and Pinterest for daily inspiration.</p>
                        <div className="social-links">
                            <a href="#" className="social-tag">#PetalsAndFlour</a>
                        </div>
                    </div>
                </div>

                <div className="contact-form-container glass">
                    <h2>Send us a Message</h2>
                    <p>We typically respond within 1-2 business days.</p>

                    <form onSubmit={handleSubmit} className="contact-form">
                        <div className="form-group-row">
                            <div className="form-group">
                                <label htmlFor="name">Full Name</label>
                                <input type="text" id="name" required placeholder="Jane Doe" />
                            </div>
                            <div className="form-group">
                                <label htmlFor="email">Email Address</label>
                                <input type="email" id="email" required placeholder="jane@example.com" />
                            </div>
                        </div>

                        <div className="form-group">
                            <label htmlFor="subject">Subject</label>
                            <select id="subject" required defaultValue="">
                                <option value="" disabled>Select a subject</option>
                                <option value="recipe">Question about a recipe</option>
                                <option value="partnership">Brand partnership</option>
                                <option value="press">Press inquiry</option>
                                <option value="other">Other</option>
                            </select>
                        </div>

                        <div className="form-group">
                            <label htmlFor="message">Your Message</label>
                            <textarea id="message" required rows={6} placeholder="How can we help you bake your next masterpiece?"></textarea>
                        </div>

                        <button type="submit" className="btn" disabled={formState !== 'idle'}>
                            {formState === 'loading' ? 'Sending...' : 'Send Message'}
                        </button>

                        {formState === 'success' && (
                            <div className="success-msg animate-fade-in">
                                Thank you for reaching out! We &apos; we &apos; receive your message and will be in touch shortly.
                            </div>
                        )}
                    </form>
                </div>
            </div>

            <style jsx>{`
        .page-header {
          text-align: center;
          margin-bottom: 5rem;
        }
        .page-header h1 {
          font-size: 3.5rem;
          margin-bottom: 1.5rem;
        }
        .page-header p {
          color: var(--muted);
          font-size: 1.25rem;
          max-width: 600px;
          margin: 0 auto;
        }

        .contact-grid {
          display: grid;
          grid-template-columns: 350px 1fr;
          gap: 5rem;
          max-width: 1000px;
          margin: 0 auto;
        }

        .contact-info {
          display: flex;
          flex-direction: column;
          gap: 3rem;
        }
        .info-item h3 {
          font-size: 1.125rem;
          text-transform: uppercase;
          letter-spacing: 1.5px;
          color: var(--accent);
          margin-bottom: 0.75rem;
          font-family: var(--font-sans);
          font-weight: 600;
        }
        .info-item p {
          color: var(--muted);
          font-size: 1.125rem;
        }
        .social-tag {
          display: inline-block;
          margin-top: 1rem;
          font-weight: 600;
          color: var(--foreground);
          border-bottom: 2px solid var(--primary);
        }

        .contact-form-container {
          padding: 3rem;
          border-radius: var(--radius-md);
          background: white;
          box-shadow: var(--shadow);
          border: 1px solid var(--border);
        }
        .contact-form-container h2 {
          font-size: 2rem;
          margin-bottom: 0.5rem;
        }
        .contact-form-container > p {
          color: var(--muted);
          margin-bottom: 2.5rem;
        }

        .contact-form {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }
        .form-group-row {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 1.5rem;
        }
        .form-group {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }
        .form-group label {
          font-size: 0.8125rem;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 1px;
          color: var(--muted);
        }
        .form-group input, 
        .form-group select, 
        .form-group textarea {
          padding: 0.875rem 1rem;
          border: 1px solid var(--border);
          border-radius: var(--radius-sm);
          font-family: var(--font-sans);
          font-size: 1rem;
          background: #fdfbf7;
          transition: border-color 0.2s;
        }
        .form-group input:focus, 
        .form-group select:focus, 
        .form-group textarea:focus {
          outline: none;
          border-color: var(--accent);
        }

        .success-msg {
          padding: 1rem;
          background: var(--secondary);
          color: #2d452d;
          border-radius: var(--radius-sm);
          margin-top: 1.5rem;
          font-weight: 500;
          text-align: center;
        }

        @media (max-width: 868px) {
          .contact-grid {
            grid-template-columns: 1fr;
            gap: 4rem;
          }
          .page-header h1 {
            font-size: 2.5rem;
          }
        }
      `}</style>
        </div>
    );
}
