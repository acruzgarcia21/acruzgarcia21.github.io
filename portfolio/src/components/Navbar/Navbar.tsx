import './Navbar.scss'

function Navbar() {
  return (
    <nav className="navbar" aria-label="Primary">
      <strong className="navbar__mark">ACG</strong>
      <div className="navbar__links">
        <a href="#work">Work</a>
        <a href="#about">About</a>
        <a href="#contact">Contact</a>
        <a href="/resume/Resume.docx" download>
          Résumé <span aria-hidden="true">↓</span>
        </a>
      </div>
    </nav>
  )
}

export default Navbar
