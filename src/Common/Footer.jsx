import React from 'react'
import { FaFacebook, FaInstagram, FaTwitter, FaYoutube } from 'react-icons/fa'

export default function Footer() {
  return (
    <footer className="footer-bg text-light pt-5 pb-3 mt-5">
      <style>{`
        .footer-bg {
          background: linear-gradient(90deg, #6366f1 0%, #312e81 100%);
        }
        .footer-title {
          font-size: 1.3rem;
          font-weight: 700;
          letter-spacing: 1px;
        }
        .footer-link:hover {
          color: #fbbf24 !important;
          text-decoration: underline;
        }
        .footer-social a {
          display: inline-block;
          width: 36px;
          height: 36px;
          line-height: 36px;
          border-radius: 50%;
          background: rgba(255,255,255,0.08);
          color: #fff;
          text-align: center;
          margin-right: 8px;
          font-size: 1.2rem;
          transition: background 0.2s, color 0.2s;
        }
        .footer-social a:hover {
          background: #fbbf24;
          color: #312e81;
        }
        .footer-hr {
          border-top: 2px solid #fbbf24;
          opacity: 0.5;
        }
      `}</style>
      <div className="container">
        <div className="row">
          <div className="col-md-4 mb-4">
            <h5 className="footer-title mb-3">Ecommerce</h5>
            <p>
              <span style={{ color: "#fbbf24", fontWeight: 600 }}>Shop smart, live better!</span><br />
              Fast delivery, secure payment, and 24/7 support. Discover the latest trends and best deals.
            </p>
          </div>
          <div className="col-md-4 mb-4">
            <h5 className="footer-title mb-3">Quick Links</h5>
            <ul className="list-unstyled">
              <li><a href="/" className="text-light text-decoration-none footer-link">Home</a></li>
              <li><a href="/product-list" className="text-light text-decoration-none footer-link">Products</a></li>
              <li><a href="#" className="text-light text-decoration-none footer-link">Contact</a></li>
            </ul>
          </div>
          <div className="col-md-4 mb-4">
            <h5 className="footer-title mb-3">Contact Us</h5>
            <p>
              <i className="bi bi-envelope-fill me-2"></i>
              <a href="mailto:support@ecommerce.com" className="text-light text-decoration-none footer-link">support@ecommerce.com</a>
            </p>
            <p>
              <i className="bi bi-telephone-fill me-2"></i>
              <a href="tel:+919876543210" className="text-light text-decoration-none footer-link">+91 98765 43210</a>
            </p>
            <div className="footer-social mt-2">
              <a href="#" title="Facebook"><i className="bi bi-facebook"> <FaFacebook /></i></a>
              <a href="#" title="Instagram"><i className="bi bi-instagram"><FaInstagram /></i></a>
              <a href="#" title="Twitter"><i className="bi bi-twitter"><FaTwitter /></i></a>
              <a href="#" title="YouTube"><i className="bi bi-youtube"><FaYoutube /></i></a>
            </div>
          </div>
        </div>
        <hr className="footer-hr" />
        <div className="text-center" style={{ fontSize: "1rem", letterSpacing: "1px" }}>
          &copy; {new Date().getFullYear()} <span style={{ color: "#fbbf24", fontWeight: 600 }}>Ecommerce</span>. All rights reserved.
        </div>
      </div>
    </footer>
  )
}
