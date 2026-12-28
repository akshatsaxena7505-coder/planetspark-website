import type { MouseEvent } from "react";

const courseLinks = [
  { label: "Public Speaking & Writing" },
  { label: "Spoken English" },
  { label: "Phonics" },
  { label: "Maths" },
];

const companyLinks = [
  { label: "Careers" },
  { label: "Teach With Us" },
  { label: "Blog" },
  { label: "Shop" },
  { label: "Contact" },
];

const preventAction = (event: MouseEvent<HTMLElement>) => {
  event.preventDefault();
};

export default function SiteFooter() {
  return (
    <footer className="site-footer" id="footer">
      <div className="container">
        <div className="footer-main">
          <div className="footer-brand">
            <a
              className="brand-link footer-brand__logo"
              role="link"
              tabIndex={0}
              aria-disabled="true"
              onClick={preventAction}
              aria-label="PlanetSpark home"
            >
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
                <li key={link.label}>
                  <a
                    role="link"
                    tabIndex={0}
                    aria-disabled="true"
                    onClick={preventAction}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-column">
            <h2>PlanetSpark</h2>
            <ul>
              {companyLinks.map((link) => (
                <li key={link.label}>
                  <a
                    role="link"
                    tabIndex={0}
                    aria-disabled="true"
                    onClick={preventAction}
                  >
                    {link.label}
                  </a>
                </li>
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