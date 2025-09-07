import React, { useState } from 'react'

export default function ContactUs() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = e => {
    e.preventDefault();
    setSubmitted(true);
    // Here you can add API call to send the message
  };

  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-md-7">
          <h2 className="mb-4 text-primary fw-bold">Contact Us</h2>
          <p className="mb-4">Have questions or need help? Fill out the form below and our team will get back to you soon.</p>
          {submitted ? (
            <div className="alert alert-success">Thank you for contacting us! We will respond soon.</div>
          ) : (
            <form onSubmit={handleSubmit} className="bg-light p-4 rounded shadow-sm">
              <div className="mb-3">
                <label className="form-label fw-semibold">Name</label>
                <input
                  type="text"
                  className="form-control"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  required
                  placeholder="Your Name"
                />
              </div>
              <div className="mb-3">
                <label className="form-label fw-semibold">Email</label>
                <input
                  type="email"
                  className="form-control"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  required
                  placeholder="you@email.com"
                />
              </div>
              <div className="mb-3">
                <label className="form-label fw-semibold">Message</label>
                <textarea
                  className="form-control"
                  name="message"
                  rows={4}
                  value={form.message}
                  onChange={handleChange}
                  required
                  placeholder="Type your message here..."
                />
              </div>
              <button type="submit" className="btn btn-primary px-4">Send Message</button>
            </form>
          )}
          <div className="mt-5">
            <h5 className="fw-bold">Contact Information</h5>
            <p><i className="bi bi-envelope-fill me-2"></i> support@ecommerce.com</p>
            <p><i className="bi bi-telephone-fill me-2"></i> +91 98765 43210</p>
            <div>
              <a href="#" className="me-3 text-primary"><i className="bi bi-facebook"></i></a>
              <a href="#" className="me-3 text-danger"><i className="bi bi-instagram"></i></a>
              <a href="#" className="me-3 text-info"><i className="bi bi-twitter"></i></a>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
