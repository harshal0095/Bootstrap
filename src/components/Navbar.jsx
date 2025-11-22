import { useEffect, useState, useRef } from 'react'
import { Link } from 'react-router-dom'
import './Navbar.css'

function Navbar() {
  useEffect(() => {
    // Initialize Bootstrap dropdowns
    const dropdownElementList = document.querySelectorAll('.dropdown-toggle')
    const dropdownList = [...dropdownElementList].map(dropdownToggleEl => {
      if (window.bootstrap && window.bootstrap.Dropdown) {
        return new window.bootstrap.Dropdown(dropdownToggleEl)
      }
      return null
    })

    return () => {
      dropdownList.forEach(dropdown => {
        if (dropdown) dropdown.dispose()
      })
    }
  }, [])

  const [mobileSearchOpen, setMobileSearchOpen] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const mobileSearchInputRef = useRef(null)

  useEffect(() => {
    if (mobileSearchOpen && mobileSearchInputRef.current) {
      mobileSearchInputRef.current.focus()
    }
  }, [mobileSearchOpen])

  const handleCloseMobileUI = () => {
    setMobileSearchOpen(false)
    setMobileMenuOpen(false)
  }

  return (
    <nav
      className={`navbar navbar-expand-lg custom-navbar ${mobileSearchOpen ? 'mobile-search-open' : ''} ${mobileMenuOpen ? 'mobile-menu-open' : ''}`}
    >
      <div className="container-fluid">
        {/* Logo */}
        <Link className="navbar-brand d-flex align-items-center" to="/" onClick={handleCloseMobileUI}>
          <img 
            src="/logo.webp" 
            alt="BootstrapMade Logo" 
            className="logo-image"
            onError={(e) => {
              if (e.currentTarget.dataset.fallback !== 'true') {
                e.currentTarget.dataset.fallback = 'true'
                e.currentTarget.src = '/logo.png'
              }
            }}
          />
        </Link>

        <div className="mobile-actions d-lg-none">
          <button
            className={`icon-btn ${mobileSearchOpen ? 'active' : ''}`}
            type="button"
            aria-label="Search"
            aria-pressed={mobileSearchOpen}
            onClick={() => {
              setMobileMenuOpen(false)
              setMobileSearchOpen(prev => !prev)
            }}
          >
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="8" cy="8" r="5" stroke="#184978" strokeWidth="1.6" fill="none"/>
              <path d="M12.5 12.5L16 16" stroke="#184978" strokeWidth="1.6" strokeLinecap="round"/>
            </svg>
          </button>
          <button 
            className={`navbar-toggler icon-btn ${mobileMenuOpen ? 'active' : ''}`} 
            type="button" 
            aria-label="Toggle navigation"
            aria-pressed={mobileMenuOpen}
            onClick={() => {
              setMobileSearchOpen(false)
              setMobileMenuOpen(prev => !prev)
            }}
          >
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M3 5H17" stroke="#184978" strokeWidth="1.8" strokeLinecap="round"/>
              <path d="M3 10H17" stroke="#184978" strokeWidth="1.8" strokeLinecap="round"/>
              <path d="M3 15H17" stroke="#184978" strokeWidth="1.8" strokeLinecap="round"/>
            </svg>
          </button>
        </div>

        {/* Navbar Items */}
        <div className={`collapse navbar-collapse ${mobileMenuOpen ? 'show' : ''}`} id="navbarNav">
          <div className="nav-content-wrapper d-flex align-items-center flex-grow-1">
            <ul className="navbar-nav align-items-center nav-center flex-grow-1">
              {/* Templates with Dropdown */}
              <li className="nav-item dropdown dropdown-hover">
                <Link
                  className="nav-link dropdown-toggle"
                  to="/"
                  id="templatesDropdown"
                  role="button"
                  aria-haspopup="true"
                  onClick={handleCloseMobileUI}
                >
                  Templates
                  <svg className="ms-1" width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M3 4.5L6 7.5L9 4.5" stroke="#00A2FF" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </Link>
                <div className="dropdown-menu mega-menu" aria-labelledby="templatesDropdown">
                  <div className="row">
                    <div className="col">
                      <a className="dropdown-item" href="#"><span className="menu-arrow">›</span> Business</a>
                      <a className="dropdown-item" href="#"><span className="menu-arrow">›</span> Education</a>
                      <a className="dropdown-item" href="#"><span className="menu-arrow">›</span> Medical</a>
                      <a className="dropdown-item" href="#"><span className="menu-arrow">›</span> Landing Page</a>
                      <a className="dropdown-item" href="#"><span className="menu-arrow">›</span> Travel</a>
                      <a className="dropdown-item" href="#"><span className="menu-arrow">›</span> Photography</a>
                      <a className="dropdown-item" href="#"><span className="menu-arrow">›</span> Real Estate</a>
                      <a className="dropdown-item" href="#"><span className="menu-arrow">›</span> Construction</a>
                      <a className="dropdown-item" href="#"><span className="menu-arrow">›</span> Free Website Templates</a>
                    </div>
                    <div className="col">
                      <a className="dropdown-item" href="#"><span className="menu-arrow">›</span> Portfolio</a>
                      <a className="dropdown-item" href="#"><span className="menu-arrow">›</span> eCommerce</a>
                      <a className="dropdown-item" href="#"><span className="menu-arrow">›</span> Coming Soon</a>
                      <a className="dropdown-item" href="#"><span className="menu-arrow">›</span> Corporate</a>
                      <a className="dropdown-item" href="#"><span className="menu-arrow">›</span> Hotel</a>
                      <a className="dropdown-item" href="#"><span className="menu-arrow">›</span> Personal</a>
                      <a className="dropdown-item" href="#"><span className="menu-arrow">›</span> Health</a>
                      <a className="dropdown-item" href="#"><span className="menu-arrow">›</span> Transportation</a>
                    </div>
                    <div className="col">
                      <a className="dropdown-item" href="#"><span className="menu-arrow">›</span> Admin</a>
                      <a className="dropdown-item" href="#"><span className="menu-arrow">›</span> Restaurant</a>
                      <a className="dropdown-item" href="#"><span className="menu-arrow">›</span> One Page</a>
                      <a className="dropdown-item" href="#"><span className="menu-arrow">›</span> Agency</a>
                      <a className="dropdown-item" href="#"><span className="menu-arrow">›</span> Events</a>
                      <a className="dropdown-item" href="#"><span className="menu-arrow">›</span> Resume / CV</a>
                      <a className="dropdown-item" href="#"><span className="menu-arrow">›</span> Website Templates</a>
                      <a className="dropdown-item" href="#"><span className="menu-arrow">›</span> Blog & Magazine</a>
                    </div>
                  </div>
                </div>
              </li>

            <li className="nav-item">
              <Link className="nav-link" to="/bootstrap-builder" onClick={handleCloseMobileUI}>
                Bootstrap Builder
              </Link>
            </li>

            <li className="nav-item">
              <a className="nav-link" href="#">Premium</a>
            </li>

            <li className="nav-item">
              <a className="nav-link" href="#">License</a>
            </li>

            <li className="nav-item">
              <a className="nav-link" href="#">Contact</a>
            </li>

            {/* Members with Icon */}
            <li className="nav-item">
              <a className="nav-link d-flex align-items-center" href="#">
                <svg className="me-2" width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M8 8C9.65685 8 11 6.65685 11 5C11 3.34315 9.65685 2 8 2C6.34315 2 5 3.34315 5 5C5 6.65685 6.34315 8 8 8Z" stroke="#184978" strokeWidth="1.5" fill="none"/>
                  <path d="M2 14C2 11.7909 4.68629 10 8 10C11.3137 10 14 11.7909 14 14" stroke="#184978" strokeWidth="1.5" strokeLinecap="round"/>
                </svg>
                Members
              </a>
            </li>
            </ul>
            {/* Search Bar */}
            <div className="search-container desktop-search ms-lg-4 mt-3 mt-lg-0">
              <input 
                type="text" 
                className="form-control search-input" 
                placeholder="Search"
              />
              <svg className="search-icon" width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="7" cy="7" r="4" stroke="#999" strokeWidth="1.5" fill="none"/>
                <path d="M10 10L13 13" stroke="#999" strokeWidth="1.5" strokeLinecap="round"/>
              </svg>
            </div>
          </div>
        </div>

        {mobileSearchOpen && (
          <div className="mobile-search-panel d-lg-none">
            <div className="search-container mobile-active">
              <input 
                type="text" 
                className="form-control search-input" 
                placeholder="Search"
                ref={mobileSearchInputRef}
              />
              <svg className="search-icon" width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="7" cy="7" r="4" stroke="#999" strokeWidth="1.5" fill="none"/>
                <path d="M10 10L13 13" stroke="#999" strokeWidth="1.5" strokeLinecap="round"/>
              </svg>
            </div>
          </div>
        )}
        {mobileMenuOpen && <div className="mobile-menu-overlay d-lg-none" onClick={() => setMobileMenuOpen(false)}></div>}
      </div>
    </nav>
  )
}

export default Navbar
