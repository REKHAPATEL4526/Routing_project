function Contact() {
  return (
    <div className="contact-container">
      <h1>Contact</h1>
      <p>Feel free to reach out if you have any suggestions or feedback.</p>

      <form>
        <input type="text" placeholder="Your Name" required />
        <input type="email" placeholder="Your Email" required />
        <textarea placeholder="Your Message" rows="5" required />
        <button type="submit" className="btn btn-primary">Send Message</button>
      </form>
    </div>
  );
}

export default Contact;


