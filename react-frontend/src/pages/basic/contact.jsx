import Navbar from "../../components/general/Navbar";
import "./css/contact.css";

const Contact = () => {
  return (
    <section className="contact">
      <Navbar />
      <div className="contact-flex">
        <h1>Contact Us</h1>
        <p>
          We'd love to hear from you! Whether you have questions, feedback, or
          need support, our team is here to help.
        </p>
        <h2>Get in Touch</h2>

        <p>
          Email: <i>blissandbrand@gmail.com</i>
        </p>
        <p>
          Phone: <i>+2547 2413 0580</i>
        </p>
        <h2>Support & Inquiries</h2>
        <ul className="support-inquiries">
          <li>
            Clients: Need help with RFQs, quotations, orders, invoices, or your
            account? Our team is here to ensure a seamless procurement
            experience.
          </li>
          <li>
            Suppliers: Have questions about supplier profiles, quotations, or
            communication with clients? We're ready to assist.
          </li>
          <li>
            General inquiries: For feedback, partnerships, or any other
            questions, don't hesitate to get in touch.
          </li>
        </ul>
        <p></p>
        <p>
          Our team is dedicated to delivering prompt and reliable support to
          ensure a seamless procurement experience.
        </p>
        <div>
          <h2>Message us:</h2>
          <p>
            Fill out the form below, and we'll get back to you as soon as
            possible
          </p>
          <form action="" className="contact-form">
            <input type="text" id="name" placeholder="Name" />
            <input type="email" id="email" placeholder="Email" />
            <input type="text" id="Subject" placeholder="Subject(Optional)" />
            <div>
              <label htmlFor="Message">Message</label>
              <textarea id="Message" cols="30" rows="10"></textarea>
            </div>
            <button type="submit">Submit</button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
