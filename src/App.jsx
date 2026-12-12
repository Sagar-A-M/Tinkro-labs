import { useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Products from "./components/Products";
import About from "./components/About";
import ContactForm from "./components/ContactForm";

export default function App() {
  const [message, setMessage] = useState("");

  const handleEnquire = (productTitle) => {
    setMessage(`Hi, I would like to enquire about ${productTitle}.`);
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Products onEnquire={handleEnquire} />
        <About />
        <ContactForm message={message} onMessageChange={setMessage} />
      </main>
      <footer className="footer">
        <p>© {new Date().getFullYear()} Tinkro Labs. All rights reserved.</p>
      </footer>
    </>
  );
}