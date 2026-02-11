import SectionHeader from './SectionHeader.jsx'

const items = [
  { quote: 'I felt safe, seen, and supported throughout labor.', name: 'Client, Lagos' },
  { quote: 'Her calm presence helped us make confident decisions.', name: 'New Parents' },
  { quote: 'We navigated the hospital with ease thanks to her guidance.', name: 'Family, Surulere' },
]

export default function Testimonials() {
  return (
    <section className="section">
      <div className="container-lg">
        <SectionHeader title="What Families Say" subtitle="Community trust built through consistent, compassionate care" />
        <div className="grid grid-3" style={{ marginTop: '1.5rem' }}>
          {items.map((t) => (
            <figure key={t.quote} className="card">
              <div style={{ display: 'flex', alignItems: 'center', gap: '.75rem' }}>
                <div style={{ width: 40, height: 40, borderRadius: 999, background: '#ecfdf5' }} />
                <figcaption style={{ fontWeight: 500, fontSize: '.9375rem', color: '#334155' }}>{t.name}</figcaption>
              </div>
              <blockquote style={{ marginTop: '.75rem' }}>“{t.quote}”</blockquote>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
