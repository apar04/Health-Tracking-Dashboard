import "./Footer.css";

const Footer = () => {
  return (
    <footer className="footer-section text-center">
      <div className="container">

        <div className="footer-top">
          <h3 className="footer-logo">HealthTracker</h3>
          <p className="footer-tagline">
            Track your health. Improve your life. Stay consistent every day.
          </p>
        </div>

        <div className="footer-social">
          <a href="#" className="social-icon"><i className="bi bi-facebook"></i></a>
          <a href="#" className="social-icon"><i className="bi bi-instagram"></i></a>
          <a href="#" className="social-icon"><i className="bi bi-twitter-x"></i></a>
          <a href="#" className="social-icon"><i className="bi bi-youtube"></i></a>
        </div>

        <div className="footer-links">
          <a href="/">Dashboard</a>
          <a href="/profile">Profile</a>
          <a href="/reminders">Reminders</a>
          <a href="/privacy-policy">Privacy Policy</a>
        </div>

        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} HealthTracker. All Rights Reserved.</p>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
