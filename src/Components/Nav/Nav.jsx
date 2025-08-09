import React from 'react'
import styles from './Nav.module.css'
import NavLogo from '../../assets/Images/Group.png'
import { Link } from 'react-router-dom'
export default function Nav() {
  return (
    <>
  <nav className="navbar navbar-expand-lg p-4">
  <div className="container">
    {/* Logo */}
    <div className="d-flex align-items-center gap-2">
      <img src={NavLogo} alt="Logo" />
      <Link className={`navbar-brand ${styles.navLogo} text-primary`} href="#">
        RENTCARS
      </Link>
    </div>

    {/* Toggler */}
    <button
      className="navbar-toggler"
      type="button"
      data-bs-toggle="collapse"
      data-bs-target="#navbarSupportedContent"
      aria-controls="navbarSupportedContent"
      aria-expanded="false"
      aria-label="Toggle navigation"
    >
      <span className="navbar-toggler-icon"></span>
    </button>

    {/* Navbar Links */}
    <div className="collapse navbar-collapse" id="navbarSupportedContent">
      <ul
        className={`navbar-nav mx-auto mb-3 mb-lg-0 text-center ${styles.navItems} gap-2`}
      >
        <li className="nav-item">
          <Link  className="nav-link active" href="#"  >
            Become a renter
          </Link>
        </li>
        <li className="nav-item">
          <Link className="nav-link active" href="#">
            Rental deals
          </Link>
        </li>
        <li className="nav-item">
          <Link className="nav-link active" href="#">
            How it works
          </Link>
        </li>
        <li className="nav-item">
          <Link className="nav-link active" href="#">
            Why choose us
          </Link>
        </li>

        {/* Buttons for small screens */}
        <li className="nav-item d-lg-none">
          <button type="button" className="btn btn-outline-primary ">
            Sign in
          </button>
        </li>
        <li className="nav-item d-lg-none">
          <button type="button" className="btn btn-primary text-white ">
            Sign up
          </button>
        </li>
      </ul>

      {/* Buttons for large screens */}
      <div className="d-none d-lg-flex gap-2">
        <button type="button" className="btn ">
          Sign in
        </button>
        <button type="button" className="btn btn-primary text-white">
          Sign up
        </button>
      </div>
    </div>
  </div>
</nav>


    </>
  )
}
