import { useState } from "react";

export default function ContactForm({ message, onMessageChange }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    const newErrors = {};

    if (!name.trim()) {
      newErrors.name = "Name is required.";
    }
    if (!email.includes("@") || !email.includes(".")) {
      newErrors.email = "Enter a valid email address.";
    }
    if (phone.trim().length !== 10 || isNaN(phone)) {
      newErrors.phone = "Enter a valid 10-digit mobile number.";
    }
    if (message.trim().length < 10) {
      newErrors.message = "Message must be at least 10 characters.";
    }

    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setSubmitted(true);
    setName("");
    setEmail("");
    setPhone("");
    onMessageChange("");
  };

  return (
    <section id="contact" className="contact-section">
      <div className="container">
        <h2 className="section-title">Contact Us</h2>
        {submitted ? (
          <div className="success-box">
            <h3>Thank you!</h3>
            <p>Your enquiry has been received. Our team will contact you soon.</p>
            <button className="btn btn-outline" onClick={() => setSubmitted(false)}>
              Send Another Message
            </button>
          </div>
        ) : (
          <form className="contact-form" onSubmit={handleSubmit} noValidate>
            <div className="form-group">
              <label htmlFor="name">Name</label>
              <input
                id="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
              {errors.name && <span className="error">{errors.name}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="email">Email</label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              {errors.email && <span className="error">{errors.email}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="phone">Mobile Number</label>
              <input
                id="phone"
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
              />
              {errors.phone && <span className="error">{errors.phone}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="message">Message</label>
              <textarea
                id="message"
                rows="4"
                value={message}
                onChange={(e) => onMessageChange(e.target.value)}
              />
              {errors.message && <span className="error">{errors.message}</span>}
            </div>

            <button type="submit" className="btn btn-primary">
              Submit Enquiry
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
