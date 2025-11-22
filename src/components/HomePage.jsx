import Navbar from './Navbar.jsx'
import TemplateCard from './TemplateCard.jsx'
import Footer from './Footer.jsx'
import '../App.css'

const templateCards = [
  {
    id: 'card-aventro',
    title: 'Aventro - Modern Business Bootstrap Template',
    description:
      'Aventro is an ideal Bootstrap template for businesses aiming to establish a strong online presence. It features a clean, professional design with responsive layouts that adapt seamlessly to all devices. Key elements include customizable sections for services, team profiles, and client testimonials.',
    ctas: [
      { label: 'Edit Online', href: 'https://builder.bootstrapmade.com/demo/Aventro/' },
      { label: 'Live Demo', href: 'https://bootstrapmade.com/demo/Aventro/' },
      { label: 'Download', href: 'https://bootstrapmade.com/aventro-bootstrap-template/' },
    ],
    image: '/laptop.webp',
  },
  {
    id: 'card-medify',
    title: 'Strive - Professional Corporate Website Template',
    description:
      'Strive is a versatile corporate template designed for modern businesses seeking a strong online presence. It features a clean, professional layout with responsive design that adapts seamlessly to all devices. Ideal for companies in tech, finance, or consulting, it includes sections for services, team profiles, and contact forms. With easy customization options, Strive helps you showcase your brand effectively and engage potential clients. Elevate your business image today.',
    ctas: [
      { label: 'Edit Online', href: 'https://builder.bootstrapmade.com/demo/Strive/' },
      { label: 'Live Demo', href: 'https://bootstrapmade.com/demo/Strive/' },
      { label: 'Download', href: 'https://bootstrapmade.com/download/strive/' },
    ],
    image: '/building.webp',
  },
  {
    id: 'card-venture',
    title: 'Landio - Landing Page Template for Effective Online Campaigns',
    description:
      'Discover Landio, the perfect landing page template for creating high-converting websites that drive business growth. Designed for startups and entrepreneurs, it features a clean layout, responsive design, and built-in call-to-action elements that engage visitors and encourage sign-ups. Ideal for product launches, digital marketing, or app promotions, Landio helps you showcase offerings with stunning visuals and seamless user experience.',
    ctas: [
      { label: 'Edit Online', href: 'https://builder.bootstrapmade.com/demo/Landio/' },
      { label: 'Live Demo', href: 'https://bootstrapmade.com/demo/Landio/' },
      { label: 'Download', href: 'https://bootstrapmade.com/download/landio/' },
    ],
    image: '/Landio.webp',
  },
  {
    id: 'card-portfolio',
    title: 'UpScale - Modern Business Website Template',
    description:
      'UpScale is a professional business template designed for companies seeking a sophisticated online presence. It features clean layouts, responsive design, and easy customization options to showcase services and team expertise. Ideal for startups and established firms alike. With integrated contact forms and portfolio sections, it helps convert visitors into clients. UpScale ensures your business stands out in a competitive market.',
    ctas: [
      { label: 'Edit Online', href: 'https://builder.bootstrapmade.com/demo/UpScale/' },
      { label: 'Live Demo', href: 'https://bootstrapmade.com/demo/UpScale/' },
      { label: 'Download', href: 'https://bootstrapmade.com/download/upscale/' },
    ],
    image: '/Upscale.webp',
  },
  {
    id: 'card-edu',
    title: 'Elevate - Modern Landing Page Template',
    description:
      'Elevate is a modern landing page template designed to capture attention and drive conversions. Built with clean design principles and responsive functionality, it helps businesses launch professional campaigns quickly.',
    ctas: [
      { label: 'Edit Online', href: 'https://builder.bootstrapmade.com/demo/Elevate/' },
      { label: 'Live Demo', href: 'https://bootstrapmade.com/demo/templates/Elevate/' },
      { label: 'Download', href: 'https://bootstrapmade.com/download/elevate/' },
    ],
    image: '/Elevate.webp',
  },
  {
    id: 'card-agency',
    title: 'Clarity - Professional Agency Website Template',
    description:
      'Clarity is a professional agency template designed for creative businesses seeking a strong online presence. It features a clean, professional layout with responsive design that adapts seamlessly to all devices. Ideal for agencies in design, marketing, or consulting, it includes sections for services, team profiles, and portfolio showcases. With easy customization options, Clarity helps you showcase your brand effectively and engage potential clients. Elevate your business image today.',
    ctas: [
      { label: 'Edit Online', href: 'https://builder.bootstrapmade.com/demo/Clarity/' },
      { label: 'Live Demo', href: 'https://bootstrapmade.com/demo/templates/Clarity/' },
      { label: 'Download', href: 'https://bootstrapmade.com/download/clarity/' },
    ],
    image: '/Clarity.webp',
  },
  {
    id: 'card-ecommerce',
    title: 'Axis - Clean Corporate Website Template',
    description:
      'Axis is a clean and lightweight corporate template designed for businesses seeking a professional online presence. It features a modern, responsive layout that adapts seamlessly to all devices, making it ideal for showcasing services, teams, and portfolios. With easy customization options, Axis helps companies build credible websites quickly. This template emphasizes simplicity and performance, ensuring fast load times and optimal user experience. Perfect for startups and established firms alike.',
    ctas: [
      { label: 'Edit Online', href: 'https://builder.bootstrapmade.com/demo/Axis/' },
      { label: 'Live Demo', href: 'https://bootstrapmade.com/demo/templates/Axis/' },
      { label: 'Download', href: 'https://bootstrapmade.com/download/axis/' },
    ],
    image: '/Axis.webp',
  },
  {
    id: 'card-2',
    title: 'CoreBiz - Bootstrap Business Template',
    description:
      'CoreBiz is a modern, responsive website template designed for businesses looking to establish a strong online presence. It features clean layouts, intuitive navigation, and customizable sections for showcasing services, teams, and portfolios. Perfect for startups and corporations alike. This template ensures your site looks professional on all devices, helping you connect with clients effectively. Built with Bootstrap for easy customization.',
    ctas: [
      { label: 'Edit Online', href: 'https://builder.bootstrapmade.com/demo/CoreBiz/' },
      { label: 'Live Demo', href: 'https://bootstrapmade.com/demo/CoreBiz/' },
      { label: 'Download', href: 'https://bootstrapmade.com/download/corebiz/' },
    ],
    image: '/CoreBiz.webp',
  },
  {
    id: 'card-3',
    title: 'Devin – Clean Multipurpose Bootstrap Website Template',
    description:
      'Devin is a clean and versatile website template designed for businesses seeking a professional online presence. It features a modern, responsive layout that adapts seamlessly to all devices, making it ideal for showcasing services, teams, and portfolios. With easy customization options, Devin helps companies build credible websites quickly. This template emphasizes simplicity and performance, ensuring fast load times and optimal user experience. Perfect for startups and established firms alike.',
    ctas: [
      { label: 'Edit Online', href: 'https://builder.bootstrapmade.com/demo/Devin/' },
      { label: 'Live Demo', href: 'https://bootstrapmade.com/demo/Devin/' },
      { label: 'Download', href: 'https://bootstrapmade.com/download/devin/' },
    ],
    image: '/Devin.webp',
  },
]

function HomePage() {
  return (
    <div className="app-shell">
      <Navbar />
      <main className="home">
        <section className="hero">
          <div className="hero-content">
            <h1 className="hero-title">
              Free & Premium Bootstrap Templates & Themes
            </h1>
            <p className="hero-subtitle">
              Join over 2 million creators! Download beautifully designed, responsive, and easy-to-customize Bootstrap
              themes for any project. Your next website starts here.
            </p>
            <div className="hero-search">
              <input type="text" placeholder="Search" aria-label="Search templates" />
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="9" cy="9" r="5.5" stroke="#4a6fa5" strokeWidth="1.8" fill="none" />
                <path d="M13.5 13.5L18 18" stroke="#4a6fa5" strokeWidth="1.8" strokeLinecap="round" />
              </svg>
            </div>
          </div>
        </section>

        <section className="cards-grid">
          {templateCards.map((card) => (
            <TemplateCard key={card.id} {...card} />
          ))}
        </section>

        <section className="info-container">
          <article className="info-section">
            <h2>High-Quality Bootstrap Themes for Every Project</h2>
            <p>
              BootstrapMade is the destination for professional, modern, and free Bootstrap templates. Our themes are built
              on the latest Bootstrap framework, ensuring a responsive, mobile-first design that looks stunning on any device.
              Whether you&apos;re building a corporate website, a creative portfolio, or a personal blog, our collection has a
              theme for you.
            </p>

            <h3>Why Choose Themes from BootstrapMade?</h3>
            <p>
              Every template we offer is crafted with precision and a focus on usability. Here&apos;s what sets our Bootstrap
              themes apart:
            </p>
            <ul>
              <li>
                <strong>Professionally Designed:</strong> Clean, modern aesthetics that follow the latest web design trends.
              </li>
              <li>
                <strong>Fully Responsive & Mobile-First:</strong> Guaranteed to work seamlessly across desktops, tablets, and
                smartphones.
              </li>
              <li>
                <strong>Easy to Customize:</strong> Built with clean, well-commented code that makes modifications simple and
                intuitive.
              </li>
              <li>
                <strong>Free & Premium Options:</strong> A vast collection of free Bootstrap themes for personal projects and
                powerful premium templates for commercial use.
              </li>
            </ul>

            <h3>Trusted by a Global Community</h3>
            <p>
              We are proud to have powered millions of websites around the world. Our commitment to quality and support has
              built a trusted brand within the developer community.
            </p>
            <ul>
              <li>
                <strong>9,462,987+</strong> Downloads
              </li>
              <li>
                <strong>149+</strong> Free Bootstrap Templates
              </li>
              <li>
                <strong>Constant Updates:</strong> We regularly release new themes and update existing ones to ensure compatibility
                and modern standards.
              </li>
            </ul>

            <p>
              Start browsing our collection today and find the perfect Bootstrap template to bring your vision to life. Follow
              us on our social channels to stay updated on our latest releases!
            </p>
          </article>
        </section>

        <section className="newsletter-section">
          <div className="newsletter-card">
            <h2>Join Our Newsletter</h2>
            <p>Subscribe to our newsletter to receive emails about new template releases and updates</p>
            <form className="newsletter-form">
              <input type="email" placeholder="Enter your Email address" aria-label="Email address" />
              <button type="submit">Subscribe</button>
            </form>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}

export default HomePage

