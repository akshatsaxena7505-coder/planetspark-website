const courseLinks = [
  { label: "Public Speaking & Writing", href: "#courses" },
  { label: "Spoken English", href: "#courses" },
  { label: "Phonics", href: "#courses" },
  { label: "Maths", href: "#courses" },
];

const companyLinks = [
  { label: "Careers", href: "https://www.planetspark.in/careers" },
  { label: "Teach With Us", href: "https://www.planetspark.in/teacher" },
  { label: "Blog", href: "https://www.planetspark.in/blogs" },
  { label: "Shop", href: "https://www.planetspark.in/shop" },
  { label: "Contact", href: "https://www.planetspark.in/contact" },
];

export default function SiteFooter() {
  return (
    <footer className="site-footer" id="footer">
      <div className="container">
        <div className="footer-main">
          <div className="footer-brand">
            <a className="brand-link footer-brand__logo" href="#home" aria-label="PlanetSpark home">
              <img
                src="/media/planetspark-logo.png"
                alt="PlanetSpark"
                width="1957"
                height="461"
                loading="lazy"
              />
            </a>
            <p>Live 1:1 learning for children ages 4-16.</p>
          </div>

          <div className="footer-column">
            <h2>Courses</h2>
            <ul>
              {courseLinks.map((link) => (
                <li key={link.label}><a href={link.href}>{link.label}</a></li>
              ))}
            </ul>
          </div>

          <div className="footer-column">
            <h2>PlanetSpark</h2>
            <ul>
              {companyLinks.map((link) => (
                <li key={link.label}><a href={link.href}>{link.label}</a></li>
              ))}
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>PlanetSpark</span>
        </div>
      </div>
    </footer>
  );
}