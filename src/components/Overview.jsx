import SectionHeader from './SectionHeader.jsx'

export default function Overview() {
  return (
    <section id="overview" className="section">
      <div className="container">
        <SectionHeader eyebrow="Business Overview" title="About Mide Birth Doula" />
        <p className="subtitle" style={{ marginTop: '1.5rem', textAlign: 'left' }}>
          Mide Birth Doula is a professional birth support service based in Lagos, Nigeria, dedicated to providing physical, emotional, and informational assistance to expectant mothers and their families. As of early 2026, Mide remains a prominent figure in the Nigerian birth support community, operating under a philosophy that emphasizes safety, empowerment, and a positive birth experience.
        </p>
      </div>
    </section>
  )
}
