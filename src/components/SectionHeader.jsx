export default function SectionHeader({ eyebrow, title, subtitle }) {
  return (
    <div className="container" style={{ textAlign: 'center' }}>
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h2 className="title">{title}</h2>
      {subtitle && <p className="subtitle">{subtitle}</p>}
    </div>
  )
}
