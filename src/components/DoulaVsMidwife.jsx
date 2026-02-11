import SectionHeader from './SectionHeader.jsx'

export default function DoulaVsMidwife() {
  return (
    <section id="doula-vs-midwife" className="section section-muted">
      <div className="container">
        <SectionHeader
          eyebrow="Understanding Roles"
          title="The Role of the Doula vs. Midwife"
        />
        <div className="subtitle" style={{ textAlign: 'left', marginTop: '1rem' }}>
          It is important to note that while Mide provides expert birth coaching, a doula is a non-medical professional. Unlike midwives, doulas do not perform clinical tasks such as monitoring vitals, ordering labs, or delivering the baby; instead, they complement the medical team by focusing exclusively on the parent's comfort and emotional stability.
        </div>
        <div className="grid grid-2" style={{ marginTop: '1.5rem' }}>
          <div className="card">
            <h3 style={{ fontWeight: 600 }}>Doula</h3>
            <ul style={{ marginTop: '.5rem', fontSize: '.9375rem', color: '#334155' }}>
              <li>Emotional and physical support</li>
              <li>Coaching, comfort measures, advocacy</li>
              <li>Non-clinical, complements medical care</li>
            </ul>
          </div>
          <div className="card">
            <h3 style={{ fontWeight: 600 }}>Midwife</h3>
            <ul style={{ marginTop: '.5rem', fontSize: '.9375rem', color: '#334155' }}>
              <li>Clinical maternity care</li>
              <li>Monitors vitals, orders labs, manages delivery</li>
              <li>Part of the medical team</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
