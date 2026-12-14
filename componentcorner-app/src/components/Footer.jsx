import './Footer.css';

function Footer({ storeName, email, phone }) {
  return (
    <footer className="footer" id="contact">
      <div>
        <h2>{storeName}</h2>
        <p>Great place to find amazing necklaces.</p>
      </div>

      <div>
        <h3>Contact Us</h3>
        <p>Email: {email}</p>
        <p>Phone: {phone}</p>
      </div>

      <p className="copyright">
        © 2026 {storeName}. All rights reserved.
      </p>
    </footer>
  );
}

export default Footer;