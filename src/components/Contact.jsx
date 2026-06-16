import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import "../styles/Contact.scss";

function Contact() {
  const form = useRef();

  // popup state
  const [popup, setPopup] = useState({
    show: false,
    message: "",
    type: "" // success or error
  });

  const showPopup = (message, type) => {
    setPopup({ show: true, message, type });

    setTimeout(() => {
      setPopup({ show: false, message: "", type: "" });
    }, 3000);
  };

  const sendEmail = (e) => {
    e.preventDefault();

    emailjs.sendForm(
      "service_3fe98py",
      "template_fdok9ba",
      form.current,
      "SJaeEmQWrbp1Njmmp"
    )
      .then((result) => {
        console.log("SUCCESS:", result.text);
        showPopup("Message sent successfully ✅", "success");
        form.current.reset();
      })
      .catch((error) => {
        console.log("ERROR:", error.text);
        showPopup("Failed to send message ❌", "error");
      });
  };

  return (
    <section id="contact" className="contact">
      <h2>Contact Me</h2>

      {/* POPUP MESSAGE */}
      {popup.show && (
        <div className={`popup ${popup.type}`}>
          {popup.message}
        </div>
      )}

      <div className="contact-container">
        <div className="form-card">
          <form
            ref={form}
            onSubmit={sendEmail}
            className="contact-form"
            action="mailto:nomcebokubheka02@gmail.com"
            method="POST"
            encType="text/plain"
          >
            <div className="field">
              <label htmlFor="name">Your Name</label>
              <input id="name" name="user_name" type="text" placeholder="Enter your name" required />
            </div>

            <div className="field">
              <label htmlFor="email">Your Email</label>
              <input id="email" name="user_email" type="email" placeholder="Enter your email" required />
            </div>

            <div className="field">
              <label htmlFor="message">Your Message</label>
              <textarea id="message" name="message" placeholder="Enter your message" rows="5" required />
            </div>

            <button type="submit" className="btn">
              Send Message
            </button>
          </form>
        </div>

        
      </div>
    </section>
  );
}

export default Contact;
