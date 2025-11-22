import '../App.css'

const companyLinks = [
  'About',
  'License',
  'PHP Email Form',
  'Terms of service',
  'Privacy policy',
  'Bootstrap Builder',
]

const popularTemplates = ['Arsha', 'iPortfolio', 'OnePage', 'Mamba', 'Company', 'MyResume']

const popularCategories = [
  'Bootstrap 5 Templates',
  'Website Templates',
  'One Page Template',
  'Portfolio Templates',
  'Free Website Templates',
  'Business Templates',
]

function FooterColumn({ title, items }) {
  return (
    <div className="footer-column">
      <h4>{title}</h4>
      <ul>
        {items.map((item) => (
          <li key={item}>
            <a href="#">{item}</a>
          </li>
        ))}
      </ul>
    </div>
  )
}

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-main">
        <div className="footer-brand">
          <div className="footer-logo">
            <img src="/footer.png" alt="BootstrapMade" />
          </div>
          <p>
            High quality free Bootstrap website templates. Build your next website with our modern and fully responsive web
            templates!
          </p>
          <div className="footer-social">
            <a href="#" aria-label="Facebook" />
            <a href="#" aria-label="Twitter" />
            <a href="#" aria-label="Instagram" />
            <a href="#" aria-label="LinkedIn" />
          </div>
        </div>
        <FooterColumn title="Company" items={companyLinks} />
        <FooterColumn title="Popular Templates" items={popularTemplates} />
        <FooterColumn title="Popular Categories" items={popularCategories} />
      </div>
      <div className="footer-bottom">
        <p>Copyright © 2025 BootstrapMade</p>
      </div>
    </footer>
  )
}

export default Footer

