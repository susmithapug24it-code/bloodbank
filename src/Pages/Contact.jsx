import { useState } from "react";
import axios from "axios";

function Contact() {
  const [message, setMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!message.trim()) {
      alert("Please enter your message");
      return;
    }

    try {
      const response = await axios.post(
        "http://localhost:9091/contact",
        {
          message: message,
        }
      );

      console.log("Backend Response:", response.data);

      alert("Message sent successfully! ✅");

      setMessage("");
    } catch (error) {
      console.error("Email Error:", error);

      if (error.response) {
        console.error("Backend Error:", error.response.data);
      }

      alert("Failed to send message ❌");
    }
  };

  return (
    <div className="page-container">
      <div className="contact-container">

        <div className="contact-info">
          <h1>Contact Us</h1>

          <p>
            If you have any questions or need assistance, contact our blood
            bank team.
          </p>

          <div className="contact-item">
            📞 <strong>+91 98765 43210</strong>
          </div>

          <div className="contact-item">
            📧 <strong>bloodbank@gmail.com</strong>
          </div>

          <div className="contact-item">
            📍 <strong>Chennai, Tamil Nadu</strong>
          </div>
        </div>

        <form className="contact-form" onSubmit={handleSubmit}>

          <label>Your Message</label>

          <textarea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Enter your message..."
            rows="7"
          />

          <button className="primary-btn" type="submit">
            Send Message
          </button>

        </form>

      </div>
    </div>
  );
}

export default Contact;