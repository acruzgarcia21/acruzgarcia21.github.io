import './Footer.scss'

function Footer() {
  return (
    <footer className="footer" id="contact">
      <h2>Contact</h2>
      <a className="footer__email" href="mailto:cgalejandro111@gmail.com">
        cgalejandro111@gmail.com
      </a>
      <div className="footer__links">
        <a href="https://github.com/acruzgarcia21">GitHub</a>
        <a href="https://linkedin.com/in/acruzgarcia">LinkedIn</a>
        <a href="/resume/Alejandro_Cruz-Garcia_Resume.pdf" download>Download résumé (PDF)</a>
      </div>
      <small>© {new Date().getFullYear()} Alejandro Cruz-Garcia</small>
    </footer>
  )
}

export default Footer
