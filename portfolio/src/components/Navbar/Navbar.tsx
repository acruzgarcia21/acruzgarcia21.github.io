import './Navbar.scss'

function Navbar() {
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <nav className="navbar" aria-label="Primary">
        <strong className="navbar__mark">
          <a href="/" aria-label="ACG, Alejandro Cruz-Garcia home">ACG</a>
        </strong>
        <div className="navbar__links">
          <a href="/#work">Work</a>
          <a href="/#about">About</a>
          <a href="/#contact">Contact</a>
          <a href="/resume/Alejandro_Cruz-Garcia_Resume.pdf" download>
            Résumé <span aria-hidden="true">↓</span>
          </a>
        </div>
      </nav>
    </>
  )
}

export default Navbar
