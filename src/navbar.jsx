import { Link, useLocation } from 'react-router-dom'

const Navbar = () => {
  const { pathname } = useLocation()

  const linkClass = (path) =>
    `nav-link ${pathname === path ? 'nav-link-active' : ''}`

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <div className="navbar-logo">
          <span className="logo-mark">🍲</span>
          <span>Spice Route India</span>
        </div>
        <nav className="navbar-links">
          <Link to="/" className={linkClass('/')}>Home</Link>
          <Link to="/menu" className={linkClass('/menu')}>Menu</Link>
          <Link to="/about" className={linkClass('/about')}>About</Link>
          <Link to="/catering" className={linkClass('/catering')}>Catering</Link>
          <Link to="/reservations" className={linkClass('/reservations')}>Reserve</Link>
        </nav>
      </div>
    </header>
  )
}

export default Navbar


