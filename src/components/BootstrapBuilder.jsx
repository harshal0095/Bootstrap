import Navbar from './Navbar.jsx'
import Footer from './Footer.jsx'
import '../App.css'

const builderFeatures = [
  {
    id: 'f1',
    text: (
      <>
        Start with over <strong>145 templates</strong>, fully designed and ready to use
      </>
    ),
  },
  {
    id: 'f2',
    text: (
      <>
        Combine over <strong>1,000 pre-built sections</strong> to create endless layouts
      </>
    ),
  },
  {
    id: 'f3',
    text: (
      <>
        <strong>Edit text</strong> instantly by clicking and typing directly on the page
      </>
    ),
  },
  {
    id: 'f4',
    text: (
      <>
        Quickly <strong>customize colors</strong> to perfectly match your brand
      </>
    ),
  },
  {
    id: 'f5',
    text: (
      <>
        Use the built-in <strong>code editor</strong> to fine-tune HTML and CSS
      </>
    ),
  },
  {
    id: 'f6',
    text: (
      <>
        Easily create, duplicate, and organize <strong>multiple pages</strong>
      </>
    ),
  },
  {
    id: 'f7',
    text: (
      <>
        <strong>Manage fonts</strong> site-wide with Google fonts or system typefaces
      </>
    ),
  },
  {
    id: 'f8',
    text: (
      <>
        Easily organize, duplicate, and switch between <strong>projects</strong>
      </>
    ),
  },
]

const builderHighlights = [
  {
    id: 'h1',
    title: 'Start from a Template or Scratch',
    description: [
      'Choose from our extensive library of professionally designed templates to jumpstart your project or start from a blank canvas and build your site from the ground up.Our templates are crafted to suit a wide range of industries and styles so you can launch faster with confidence.',
      
    ],
    image: '/starter-poster.webp',
    link: 'https://bootstrapmade.com/content/builder-features/builder-select-template.mp4',
  },
  {
    id: 'h2',
    title: 'Flexible Section Management',
    description: [
      'Add, remove, and reorder sections to create the perfect layout for your website. Customize every detail of your template—from header to footer—without touching complex code.',
      'Keep pages organized while experimenting with different flows that showcase your brand in the best light.',
    ],
    image: '/Landio.webp',
  },
  {
    id: 'h3',
    title: 'Streamlined Publishing Workflow',
    description: [
      'Preview changes instantly, collaborate with teammates, and export production-ready code when you are happy with the design.',
      'Built-in optimizations ensure your exported project is lightweight, responsive, and easy to maintain.',
    ],
    image: '/building.webp',
  },
  {
    id: 'h4',
    title: 'Live Preview & Version Control',
    description: [
      'Toggle between desktop, tablet, and mobile previews to perfect every breakpoint before you publish.',
      'Create snapshots of your progress so you can roll back to earlier versions whenever you need to.',
    ],
    image: '/laptop.webp',
  },
  {
    id: 'h5',
    title: 'Collaborate with Your Team',
    description: [
      'Invite teammates to review drafts, leave comments, and co-edit layouts in real time.',
      'Assign roles to designers, developers, and stakeholders to keep every project organized and on schedule.',
    ],
    image: '/CoreBiz.webp',
  },
  {
    id: 'h6',
    title: 'Reusable Global Components',
    description: [
      'Build once and reuse components across multiple pages to keep your design system consistent.',
      'Update shared elements instantly and push the changes everywhere with a single click.',
    ],
    image: '/Axis.webp',
  },
  {
    id: 'h7',
    title: 'Performance-Ready Export',
    description: [
      'Export clean, production-ready Bootstrap code bundles optimized for fast load times and best practices.',
      'Integrate the output with your favorite frameworks or CMS without extra refactoring.',
    ],
    image: '/Devin.webp',
  },
]

function BuilderFeature({ children }) {
  return (
    <li className="builder-feature">
      <svg width="22" height="22" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
        <circle cx="10" cy="10" r="9" stroke="#05A4E4" strokeWidth="1.5" fill="rgba(2, 160, 241, 0.08)" />
        <path d="M6.4 10.2L8.6 12.4L13.6 7.4" stroke="#05A4E4" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <span>{children}</span>
    </li>
  )
}

function BootstrapBuilder() {
  return (
    <div className="builder-shell">
      <Navbar />
      <main className="builder-main">
        <section className="builder-hero">
          <h1>Build Your Bootstrap Website Online in Minutes</h1>
          <p>
            Fully customize layouts, add, reorder, or remove sections, edit text, change colors, edit the code, and export it
            for final tweaks.
          </p>
          <div className="builder-cta">
            <a className="builder-btn primary" href="https://builder.bootstrapmade.com/demo" target="_blank" rel="noreferrer noopener">
              Try the Demo
            </a>
            <a className="builder-btn secondary" href="https://builder.bootstrapmade.com/" target="_blank" rel="noreferrer noopener">
              Get Access
            </a>
          </div>
          <div className="builder-features-grid">
            <ul>
              {builderFeatures.slice(0, 4).map((feature) => (
                <BuilderFeature key={feature.id}>{feature.text}</BuilderFeature>
              ))}
            </ul>
            <ul>
              {builderFeatures.slice(4).map((feature) => (
                <BuilderFeature key={feature.id}>{feature.text}</BuilderFeature>
              ))}
            </ul>
          </div>
        </section>

        <section className="builder-overview">
          {builderHighlights.map((highlight) => (
            <article key={highlight.id} className="builder-overview-card">
              <div className="builder-overview-copy">
                <h3>{highlight.title}</h3>
                {highlight.description.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>
              <div className="builder-overview-media">
                {highlight.link ? (
                  <a
                    href={highlight.link}
                    target="_blank"
                    rel="noreferrer noopener"
                    aria-label={`${highlight.title} video`}
                  >
                    <img src={highlight.image} alt={highlight.title} />
                    <span className="builder-overview-play" aria-hidden />
                  </a>
                ) : (
                  <>
                    <img src={highlight.image} alt={highlight.title} />
                    <span className="builder-overview-play" aria-hidden />
                  </>
                )}
              </div>
            </article>
          ))}
        </section>
      </main>
      <Footer />
    </div>
  )
}

export default BootstrapBuilder
