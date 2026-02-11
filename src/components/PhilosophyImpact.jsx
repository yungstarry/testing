import SectionHeader from './SectionHeader.jsx'
import Button from './Button.jsx'

export default function PhilosophyImpact() {
  return (
    <section id="philosophy" className="section">
      <div className="container-lg">
        <SectionHeader
          eyebrow="Philosophy and Impact"
          title="Safe, Seen, and Supported"
          subtitle="Advocacy, intuitive care, and better outcomes for families"
        />
        <div className="grid" style={{ marginTop: '2rem', gridTemplateColumns: '1fr', gap: '2rem' }}>
          <div>
            <p className="subtitle" style={{ textAlign: 'left' }}>
              Mide Birth Doula advocates for "unfiltered realness" and intuitive support, aiming to ensure every mother feels "safe, seen, and supported". This approach is particularly vital in the Nigerian context, where research has shown that high numbers of women experience physical or verbal abuse during facility-based childbirth. By acting as a bridge between clinical medical teams and the personal experience of the parents, Mide helps navigate complex healthcare systems.
            </p>
            <div className="grid grid-3" style={{ marginTop: '1rem' }}>
              <div className="pill">
                <div className="pill-title">Reduced Interventions</div>
                <div className="pill-desc">
                  Lower rates of C-sections and reduced need for pain-relief medications.
                </div>
              </div>
              <div className="pill">
                <div className="pill-title">Shorter Labor</div>
                <div className="pill-desc">
                  Continuous support is scientifically proven to decrease labor duration.
                </div>
              </div>
              <div className="pill">
                <div className="pill-title">Better Wellbeing</div>
                <div className="pill-desc">
                  Decreased risk of postpartum anxiety and depression.
                </div>
              </div>
            </div>
          </div>
          <div className="card">
            <h3 style={{ fontWeight: 600, fontSize: '1.0625rem' }}>Who This Is For</h3>
            <ul style={{ marginTop: '.5rem', color: '#334155' }}>
              <li>Expectant mothers seeking compassionate, continuous support</li>
              <li>Families planning hospital or home births in Lagos</li>
              <li>Parents looking for evidence-based guidance and advocacy</li>
              <li>Those wanting a calmer, more confident birth experience</li>
            </ul>
            <div style={{ marginTop: '1rem' }}>
              <Button href="#booking">Book a Connect Call</Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
