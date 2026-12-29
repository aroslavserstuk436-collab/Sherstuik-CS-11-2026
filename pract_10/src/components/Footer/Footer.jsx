import "./Footer.css";
import Logo from "../Logo";

export default function Footer() {
  return (
    <footer id="contact">
      <div className="wrap">
        <Logo />
        <div className="columns">
          <div>
            <h4>Address</h4>
            Leaf &amp; Letter Books
            <br />
            148 Willow Street
            <br />
            Portland, OR 97205
          </div>
          <div>
            <h4>Opening Hours</h4>
            Monday–Friday: 9:00 AM–7:00 PM
            <br />
            Saturday: 10:00 AM–6:00 PM
            <br />
            Sunday: 11:00 AM–5:00 PM
          </div>
          <div>
            <h4>Contact</h4>
            Phone: +1 503 555 0148
            <br />
            Email: hello@leafandletterbooks.com
          </div>
          <div>
            <h4>Send Us a Message</h4>
            Looking for a particular title, planning a book-club order,
            or interested in an upcoming event?
          </div>
        </div>
      </div>
    </footer>
  );
}
