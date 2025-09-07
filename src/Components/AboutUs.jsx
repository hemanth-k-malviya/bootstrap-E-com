import React from 'react'

export default function AboutUs() {
  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-md-8">
          <h2 className="mb-4 text-primary fw-bold">About Us</h2>
          <p className="lead mb-4">
            Welcome to <span className="fw-semibold text-warning">Ecommerce</span>! We are dedicated to bringing you the best online shopping experience with a wide range of products, unbeatable prices, and fast delivery.
          </p>
          <div className="mb-4">
            <h5 className="fw-bold">Our Mission</h5>
            <p>
              To make shopping easy, affordable, and enjoyable for everyone. We strive to offer quality products, secure payment options, and excellent customer service.
            </p>
          </div>
          <div className="mb-4">
            <h5 className="fw-bold">Why Choose Us?</h5>
            <ul>
              <li>Wide selection of products</li>
              <li>Fast and reliable delivery</li>
              <li>Secure payment methods</li>
              <li>24/7 customer support</li>
              <li>Easy returns and refunds</li>
            </ul>
          </div>
          <div>
            <h5 className="fw-bold">Contact Information</h5>
            <p><i className="bi bi-envelope-fill me-2"></i> support@ecommerce.com</p>
            <p><i className="bi bi-telephone-fill me-2"></i> +91 98765 43210</p>
          </div>
        </div>
      </div>
    </div>
  )
}
