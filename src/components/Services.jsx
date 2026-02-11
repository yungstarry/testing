import Button from './Button.jsx'
import SectionHeader from './SectionHeader.jsx'

const items = [
  {
    title: 'Birth Coaching',
    desc: 'Tailored sessions to help expectant parents prepare mentally and physically for labor, focusing on building a positive mindset.',
  },
  {
    title: 'Labor and Delivery Support',
    desc: 'Continuous physical and emotional presence during active labor, whether in a hospital or home setting.',
  },
  {
    title: 'Prenatal Classes',
    desc: 'Educational programs in Lagos covering labor preparation, natural birth techniques, and evidence-based maternity care.',
  },
  {
    title: 'Postpartum Care',
    desc: 'Guidance and nurturing support in the immediate period after birth to help families adjust to life with a newborn.',
  },
]

export default function Services() {
  return (
    <section id="services" className="section section-muted">
      <div className="container-lg">
        <SectionHeader
          eyebrow="Core Services"
          title="Support Across Your Birth Journey"
          subtitle="Comprehensive care tailored to your family’s needs"
        />
        <div className="grid grid-4" style={{ marginTop: '1.5rem' }}>
          {items.map((item) => (
            <div key={item.title} className="card">
              <div className="icon">{item.title[0]}</div>
              <div className="card-title">{item.title}</div>
              <div className="card-desc">{item.desc}</div>
              <div style={{ marginTop: '.75rem' }}>
                <Button href="#booking" variant="ghost">
                  Book Now
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
