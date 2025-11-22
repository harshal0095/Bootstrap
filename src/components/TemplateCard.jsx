import '../App.css'

function TemplateCard({ title, description, ctas, image }) {
  return (
    <article className="feature-card">
      <div
        className="feature-media"
        style={{ backgroundImage: `url(${image})` }}
        role="img"
        aria-label={title}
      />
      <div className="feature-details">
        <h2>{title}</h2>
        <p>{description}</p>
        <div className="feature-actions">
          {ctas.map(({ label, href }) => (
            <a key={label} href={href} target="_blank" rel="noreferrer noopener">
              {label}
            </a>
          ))}
        </div>
      </div>
    </article>
  )
}

export default TemplateCard

