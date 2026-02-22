import React, { useState } from "react";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { MapPin, Phone, Clock, Star } from "lucide-react";

export default function MidtownCreameryWebsite() {
  const [formData, setFormData] = useState({ name: "", email: "", order: "" });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Order request submitted! We will contact you shortly.");
    setFormData({ name: "", email: "", order: "" });
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-pink-50 to-white text-gray-800">
      {/* Hero Section */}
      <section className="text-center py-20 px-6 bg-gradient-to-r from-pink-200 via-purple-200 to-yellow-100">
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-5xl md:text-6xl font-extrabold mb-6"
        >
          Midtown Creamery
        </motion.h1>
        <p className="text-lg md:text-xl max-w-2xl mx-auto mb-8">
          Brooklyn Born. Miami Perfected. Handcrafted homemade ice cream made with love since 2017.
        </p>
        <div className="flex justify-center gap-4 flex-wrap">
          <a href="https://places.singleplatform.com" target="_blank">
            <Button className="rounded-2xl px-6 py-3 text-lg shadow-lg">
              View Menu
            </Button>
          </a>
          <a href="https://www.ubereats.com" target="_blank">
            <Button variant="outline" className="rounded-2xl px-6 py-3 text-lg">
              Order on Uber Eats
            </Button>
          </a>
        </div>
      </section>

      {/* About Section */}
      <section className="py-16 px-6 max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        <div>
          <h2 className="text-3xl font-bold mb-6">About Us</h2>
          <p className="text-lg leading-relaxed">
            Midtown Creamery is a family-owned ice cream shop located in the heart of Miami.
            We create premium handcrafted ice cream, over-the-top milkshakes, and creative
            dessert experiences that bring smiles to every customer.
          </p>
        </div>
        <Card className="rounded-2xl shadow-xl">
          <CardContent className="p-8 space-y-4">
            <div className="flex items-center gap-3">
              <Star className="w-5 h-5" />
              <span>4.8 Rating (671 Reviews)</span>
            </div>
            <div className="flex items-center gap-3">
              <MapPin className="w-5 h-5" />
              <span>2690 NE 2nd Ave, Miami, FL 33137</span>
            </div>
            <div className="flex items-center gap-3">
              <Phone className="w-5 h-5" />
              <span>+1 (786) 536-2281</span>
            </div>
            <div className="flex items-center gap-3">
              <Clock className="w-5 h-5" />
              <span>Open Daily • Closes at 12 AM</span>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Products Section */}
      <section className="py-16 px-6 bg-pink-50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12">Signature Favorites</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "Fruit Loops & Oreo O’s Cereal Bowl",
                img: "https://images.unsplash.com/photo-1563805042-7684c019e1cb",
              },
              {
                title: "Nutella Oreo & Strawberry Milkshake",
                img: "https://images.unsplash.com/photo-1572490122747-3968b75cc699",
              },
              {
                title: "Bubble Waffle Supreme",
                img: "https://images.unsplash.com/photo-1505253716362-afaea1d3d1af",
              },
            ].map((item, index) => (
              <Card key={index} className="rounded-2xl shadow-lg overflow-hidden">
                <img src={item.img} alt={item.title} className="h-56 w-full object-cover" />
                <CardContent className="p-6">
                  <h3 className="text-xl font-semibold">{item.title}</h3>
                  <p className="mt-3 text-gray-600">
                    Freshly made with premium ingredients and served with love.
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Online Order Form */}
      <section className="py-16 px-6 max-w-3xl mx-auto">
        <h2 className="text-3xl font-bold text-center mb-8">Quick Order Request</h2>
        <form onSubmit={handleSubmit} className="space-y-6">
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            value={formData.name}
            onChange={handleChange}
            required
            className="w-full p-3 border rounded-2xl"
          />
          <input
            type="email"
            name="email"
            placeholder="Your Email"
            value={formData.email}
            onChange={handleChange}
            required
            className="w-full p-3 border rounded-2xl"
          />
          <textarea
            name="order"
            placeholder="What would you like to order?"
            value={formData.order}
            onChange={handleChange}
            required
            className="w-full p-3 border rounded-2xl h-32"
          />
          <Button type="submit" className="w-full rounded-2xl text-lg">
            Submit Order
          </Button>
        </form>
      </section>

      {/* Google Map Embed */}
      <section className="py-16 px-6">
        <h2 className="text-3xl font-bold text-center mb-8">Find Us</h2>
        <div className="max-w-6xl mx-auto rounded-2xl overflow-hidden shadow-xl">
          <iframe
            title="Midtown Creamery Location"
            src="https://www.google.com/maps?q=2690+NE+2nd+Ave,+Miami,+FL+33137&output=embed"
            width="100%"
            height="450"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
          ></iframe>
        </div>
      </section>

      {/* Social Section */}
      <section className="py-16 px-6 text-center">
        <h2 className="text-3xl font-bold mb-6">Follow Our Sweet Journey</h2>
        <div className="flex justify-center gap-4">
          <a href="https://www.instagram.com/midtowncreamery" target="_blank">
            <Button className="rounded-2xl px-6">Instagram</Button>
          </a>
          <a href="https://www.facebook.com/midtowncreamery" target="_blank">
            <Button variant="outline" className="rounded-2xl px-6">Facebook</Button>
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-10 text-center">
        <p className="text-lg font-semibold">Midtown Creamery</p>
        <p className="text-sm mt-2">© {new Date().getFullYear()} All Rights Reserved</p>
      </footer>
    </div>
  );
}
