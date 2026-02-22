# Midtown-Creamery-website
You can keep it simple—something like "A showcase website for Midtown Creamery, highlighting products, location, and contact info
import React, { useState } from "react";
import { motion } from "framer-motion";
import { MapPin, Phone, Clock, Star } from "lucide-react";

export default function MidtownCreameryWebsite() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Simple mailto fallback (client can later connect real email service)
    window.location.href = `mailto:midtowncreamery@gmail.com?subject=Website Order Inquiry&body=Name: ${formData.name}%0AEmail: ${formData.email}%0A%0AOrder Details:%0A${formData.message}`;

    setSubmitted(true);
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <div style={{ fontFamily: "Arial, sans-serif", lineHeight: "1.6" }}>
      {/* HERO */}
      <section style={{ padding: "90px 20px", textAlign: "center", background: "#fde2f3" }}>
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          style={{ fontSize: "48px", marginBottom: "20px" }}
        >
          Midtown Creamery
        </motion.h1>
        <p style={{ fontSize: "18px", maxWidth: "600px", margin: "0 auto 30px" }}>
          Brooklyn Born. Miami Perfected. Handcrafted homemade ice cream made with love since 2017.
        </p>
        <div>
          <a href="https://places.singleplatform.com" target="_blank" style={{ marginRight: "15px" }}>
            View Menu
          </a>
          <a href="https://www.ubereats.com" target="_blank">
            Order Online
          </a>
        </div>
      </section>

      {/* ABOUT */}
      <section style={{ padding: "70px 20px", maxWidth: "900px", margin: "auto" }}>
        <h2>About Us</h2>
        <p>
          Midtown Creamery is a family-owned ice cream shop located in the heart of Miami.
          We specialize in premium handcrafted ice cream, gourmet milkshakes, cereal bowls,
          and signature bubble waffle creations that turn every visit into a sweet memory.
        </p>

        <div style={{ marginTop: "30px" }}>
          <p><Star size={16}/> 4.8 Rating (671 Reviews)</p>
          <p><MapPin size={16}/> 2690 NE 2nd Ave, Miami, FL 33137</p>
          <p><Phone size={16}/> +1 (786) 536-2281</p>
          <p><Clock size={16}/> Open Daily • Closes at 12 AM</p>
        </div>
      </section>

      {/* PRODUCTS */}
      <section style={{ padding: "70px 20px", background: "#fff0f6" }}>
        <h2 style={{ textAlign: "center" }}>Signature Favorites</h2>
        <ul style={{ maxWidth: "700px", margin: "30px auto", fontSize: "18px" }}>
          <li>Fruit Loops & Oreo O’s Cereal Bowl</li>
          <li>Nutella Oreo & Strawberry Milkshake</li>
          <li>Bubble Waffle Supreme</li>
        </ul>
      </section>

      {/* CONTACT / ORDER FORM */}
      <section style={{ padding: "70px 20px", maxWidth: "700px", margin: "auto" }}>
        <h2>Contact / Order Inquiry</h2>
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            value={formData.name}
            onChange={handleChange}
            required
            style={{ width: "100%", padding: "10px", marginBottom: "15px" }}
          />
          <input
            type="email"
            name="email"
            placeholder="Your Email"
            value={formData.email}
            onChange={handleChange}
            required
            style={{ width: "100%", padding: "10px", marginBottom: "15px" }}
          />
          <textarea
            name="message"
            placeholder="Your Order or Message"
            value={formData.message}
            onChange={handleChange}
            required
            style={{ width: "100%", padding: "10px", height: "120px", marginBottom: "15px" }}
          />
          <button type="submit" style={{ padding: "12px 25px" }}>
            Send Message
          </button>
        </form>
        {submitted && <p style={{ marginTop: "15px", color: "green" }}>Opening your email app...</p>}
      </section>

      {/* MAP */}
      <section style={{ padding: "70px 20px" }}>
        <h2 style={{ textAlign: "center" }}>Find Us</h2>
        <iframe
          title="Midtown Creamery Location"
          src="https://www.google.com/maps?q=2690+NE+2nd+Ave,+Miami,+FL+33137&output=embed"
          width="100%"
          height="400"
          style={{ border: 0, marginTop: "20px" }}
          loading="lazy"
        />
      </section>

      {/* SOCIAL */}
      <section style={{ padding: "60px 20px", textAlign: "center" }}>
        <h2>Follow Us</h2>
        <p>
          <a href="https://www.instagram.com/midtowncreamery" target="_blank">Instagram</a> |
          <a href="https://www.facebook.com/midtowncreamery" target="_blank"> Facebook</a>
        </p>
      </section>

      {/* FOOTER */}
      <footer style={{ padding: "25px", textAlign: "center", background: "#000", color: "#fff" }}>
        © {new Date().getFullYear()} Midtown Creamery. All Rights Reserved.
      </footer>
    </div>
  );
}
