"use client";
import Link from "next/link";

export default function Page() {
  return (
    <div className="scroll-smooth">
      {/* Navbar */}
      <header className="p-4 bg-blue-600 text-white flex gap-6 justify-center sticky top-0 shadow-md z-50">
        <a href="#home" className="hover:text-yellow-300">Home</a>
        <a href="#about" className="hover:text-yellow-300">About</a>
        <a href="#contact" className="hover:text-yellow-300">Contact</a>
      </header>

      {/* Home Section */}
      <section
        id="home"
        className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-r from-blue-100 to-blue-200"
      >
        <h1 className="text-5xl font-extrabold mb-6 text-blue-700">🏠 Welcome to Home</h1>
        <img src="/food.jpg" alt="Home" className="rounded-2xl shadow-lg w-96 hover:scale-105 transition" />
        <p className="mt-4 text-lg text-gray-700 max-w-xl text-center">
          This is the home section of our Next.js + Tailwind project. Explore About and Contact below!
        </p>
      </section>

      {/* About Section */}
      <section
        id="about"
        className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-r from-white to-gray-100"
      >
        <h1 className="text-5xl font-extrabold mb-6 text-gray-800">ℹ️ About Us</h1>
        <img src="/mic.jpg" alt="About" className="rounded-full shadow-lg w-96 mb-6 hover:scale-105 transition" />
        <p className="max-w-2xl text-center text-gray-600 text-lg leading-relaxed">
          We are a passionate team dedicated to building modern and user-friendly web apps.
          Our mission is to create fast, reliable, and scalable solutions for everyone.
        </p>
      </section>

      {/* Contact Section */}
      <section
        id="contact"
        className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-r from-gray-100 to-gray-200"
      >
        <h1 className="text-5xl font-extrabold mb-6 text-blue-800">📩 Contact Us</h1>
        <img src="/mug.jpg" alt="Contact" className="rounded-full shadow-lg w-96 mb-6 hover:scale-105 transition" />

        <form className="bg-white p-8 rounded-2xl shadow-xl space-y-4 w-96">
          <input
            type="text"
            placeholder="Your Name"
            className="w-full border rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <input
            type="email"
            placeholder="Your Email"
            className="w-full border rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <textarea
            placeholder="Your Message"
            className="w-full border rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
            rows={4}
          />
          <button
            type="submit"
            className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 w-full transition"
          >
            Send Message
          </button>
        </form>
      </section>
    </div>
  );
}
