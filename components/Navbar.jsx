"use client";
import Link from "next/link";
import { useState } from "react";
import styles from "../styles/navbar.css";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const closeMenu = () => setOpen(false);
  return (
    <header>
      {/* Top strip */}
      <div className="top-navbar container">
        <div className="inner">
          <a
            href="https://www.google.com/maps/place/4404+W+William+Cannon+Dr,+Austin,+TX+78749"
            target="_blank"
            rel="noopener noreferrer"
            className="top-address"
          >
            <span className="nav-icon">
              <svg viewBox="0 0 24 24" fill="none">
                <path
                  d="M12 2C7.86 2 4.5 5.36 4.5 9.5c0 5.25 7.5 12.5 7.5 12.5s7.5-7.25 7.5-12.5C19.5 5.36 16.14 2 12 2z"
                  stroke="currentColor"
                  strokeWidth="1.8"
                />
                <circle
                  cx="12"
                  cy="9.5"
                  r="2.5"
                  stroke="currentColor"
                  strokeWidth="1.8"
                />
              </svg>
            </span>
            4404 W. William Cannon Ste L Austin, Texas 78749
          </a>

          <div>
            <a
              href="https://order.toasttab.com/online/cypress-grill"
              target="_blank"
              rel="noopener noreferrer"
            >
              Order Online
            </a>

            <a
              href="https://www.doordash.com/store/cypress-grill-austin-36208567/81888968/"
              target="_blank"
              rel="noopener noreferrer"
            >
              DoorDash Delivery
            </a>

            <div className="dropdown gift-dropdown">
              <a href="#">Gift Cards ▾</a>
              <div className="dropdown-content">
                <a
                  href="https://order.toasttab.com/egiftcards/cypress-grill"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Buy Gift Card
                </a>
                <a
                  href="https://www.toasttab.com/cypress-grill/findcard"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Check Gift Card Balance
                </a>
              </div>
            </div>

            <div className="dropdown gift-dropdown">
              <a href="#">Loyalty Club ▾</a>
              <div className="dropdown-content">
                <a
                  href="https://www.toasttab.com/cypress-grill/rewardsLookup"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Check Loyalty Points
                </a>
                <a
                  href="https://www.toasttab.com/cypress-grill/rewardsSignup"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Signup for Loyalty Club
                </a>
              </div>
            </div>
          </div>

          <a href="tel:5123587474" className="top-address">
            <span className="nav-icon">
              <svg viewBox="0 0 24 24" fill="none">
                <path
                  d="M4 5c0 9 6 15 15 15l2-2c.5-.5.5-1.3 0-1.8l-3-2c-.5-.4-1.2-.3-1.7.1l-1.3 1.3c-2.6-1.3-4.8-3.5-6.1-6.1l1.3-1.3c.4-.4.5-1.1.1-1.7l-2-3c-.5-.6-1.3-.6-1.8 0L4 5z"
                  stroke="currentColor"
                  strokeWidth="1.8"
                />
              </svg>
            </span>
            512.358.7474
          </a>
        </div>
      </div>

      {/* Main navigation */}
      <nav className="main-navbar">
        <div className="nav-inner">
          {/* LOGO NOW CLICKABLE */}
          <Link href="/" className="logo" onClick={closeMenu}>
            <img src="/images/logo.png" alt="Restaurant Logo" />
          </Link>

          <div
            className={`hamburger ${open ? "open" : ""}`}
            onClick={() => setOpen(!open)}
          >
            <span></span>
            <span></span>
            <span></span>
          </div>

          <div className={`menu ${open ? "menu-open" : ""}`}>
            {/* MOBILE TOP INFO (from top navbar) */}
            <div className="mobile-top-info">
              <a href="tel:5123587474" onClick={closeMenu}>📞 512.358.7474</a>
              <a
                href="https://www.google.com/maps/place/4404+W+William+Cannon+Dr,+Austin,+TX+78749"
                target="_blank"
                rel="noopener noreferrer"
                onClick={closeMenu}
              >
                📍 4404 W. William Cannon Ste L
              </a>
            </div>

            <Link href="/about" onClick={closeMenu}>About Us</Link>

            <div className="dropdown">
              <a href="#">Eat</a>
              <div className="dropdown-content">
                <Link href="/eat/starters" onClick={closeMenu}>Starters, Sides & Kids</Link>
                <Link href="/eat/cajun" onClick={closeMenu}>Cajun, Specialties and Seafood</Link>
                <Link href="/eat/poboys" onClick={closeMenu}>Po'Boys, Muffuletas and Sandwiches</Link>
                <Link href="/eat/salads" onClick={closeMenu}>Salads, Pastas and Desserts</Link>
                <Link href="/eat/lunch-specials" onClick={closeMenu}>Lunch Specials</Link>
                <Link href="/eat/brunch" onClick={closeMenu}>New Orleans Brunch</Link>
              </div>
            </div>

            <Link href="/drinks" onClick={closeMenu}>Drinks</Link>  
            <div className="dropdown">
              <a href="#">Catering</a>
              <div className="dropdown-content">
                <Link href="/catering/catering-pickup" onClick={closeMenu}>Catering Pick-Up</Link>
                <Link href="/catering/catering-service" onClick={closeMenu}>
                  Catering Full-Service
                </Link>
              </div>
            </div>

            <a href="https://www.yelp.com/waitlist/cypress-grill-austin/widget" onClick={closeMenu}>
              Waitlist
            </a>
            <a href="https://www.yelp.com/reservations/cypress-grill-austin/widget" onClick={closeMenu}>
              Reservations
            </a>

            <a
              href="https://www.facebook.com/cypressgrillatx/"
              target="_blank"
              rel="noopener noreferrer"
              className="nav-facebook"
              aria-label="Facebook"
              onClick={closeMenu}
            >
              <svg viewBox="0 0 24 24">
                <path d="M22.675 0h-21.35C.597 0 0 .597 0 1.326v21.348C0 23.403.597 24 1.326 24h11.495v-9.294H9.692v-3.622h3.129V8.413c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.464.099 2.795.143v3.24l-1.918.001c-1.504 0-1.796.715-1.796 1.763v2.31h3.587l-.467 3.622h-3.12V24h6.116C23.403 24 24 23.403 24 22.674V1.326C24 .597 23.403 0 22.675 0z" />
              </svg>
            </a>
          </div>
        </div>
      </nav>
    </header>
  );
}
