import Button from './Button.jsx'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container-lg footer-row">
        <div className="footer-text">© {new Date().getFullYear()} Mide Birth Doula • Lagos, Nigeria</div>
        <div style={{ display: 'flex', gap: '.5rem', alignItems: 'center' }}>
          <a href="#hero" style={{ fontWeight: 500, color: '#334155' }}>Back to top</a>
          <Button href="https://instagram.com/midebirthdoula">Book Now</Button>
        </div>
      </div>
    </footer>
  )
}
