function Footer() {
  return (
    <footer className="footer" id="contact">
      <div className="footer-main">
        <div className="footer-brand-block">
          <a className="footer-brand" href="#top">TRUEWALK<span>®</span></a>
          <p>Everyday footwear. Wholesale confidence.</p>
          <p className="footer-company">A brand by <strong>ARJUN INTERNATIONAL</strong></p>
          <p>Jalandhar, Punjab, India</p>
        </div>
        <div className="footer-links">
          <h4>EXPLORE</h4>
          <a href="#collection">Wholesale collection</a>
          <a href="#about">Our story</a>
          <a href="#policies">Wholesale information</a>
        </div>
        <div className="footer-contact">
          <h4>GET IN TOUCH</h4>
          <div className="manager-contact">
            <span className="manager-label">HEAD MANAGER</span>
            <strong className="manager-name">Rashpal</strong>
            <a className="manager-phone" href="tel:+917527987704">+91 75279 87704</a>
          </div>
          <a href="mailto:rashpalbhagat4@gmail.com">rashpalbhagat4@gmail.com</a>
          <a href="https://wa.me/917527987704" target="_blank" rel="noreferrer">WhatsApp enquiries ↗</a>
          <p>GSTIN: 03AFXPK7948B1Z5</p>
        </div>
      </div>
      <div className="footer-bottom">
        <span>30 YEARS OF FOOTWEAR BUSINESS EXPERIENCE</span>
        <span>© {new Date().getFullYear()} TRUEWALK · ARJUN INTERNATIONAL</span>
        <a href="#top">BACK TO TOP ↑</a>
      </div>
    </footer>
  );
}
export default Footer;
