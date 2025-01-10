"use client";

import dynamic from "next/dynamic";
import { useState, useEffect } from "react";
import Lottie from "lottie-react";
import animationData from "../../../../public/animation/c1.json";

const Header = dynamic(() => import("@/app/Component/Header/Header"), {
  ssr: false,
});

const Footer = dynamic(() => import("@/app/Component/Footer/Footer"), {
  ssr: false,
});

const ContactUs = () => {
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return null;
  }

  return (
    <div className="min-h-screen bg-black flex flex-col">
      <Header background="header" />

      <section className="w-full bg-black px-4 md:px-8 lg:px-32  h-auto">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 py-8">
          <div className="flex flex-col justify-start text-center md:text-left">
            <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-white mb-4">
              Let's Get in <span className="text-purple-500">Touch!</span>
            </h1>
            <p className="text-sm md:text-base text-white opacity-75">
              Have a question or need assistance? Reach out to us via email,
              phone, or the contact form below. We're eager to assist you.
            </p>
            <Lottie
              animationData={animationData}
              loop
              autoplay
              className="h-48 md:h-64 lg:h-72 w-auto mx-auto md:mx-0"
            />
          </div>

          <div className="rounded-lg p-4 md:p-8">
            <form className="space-y-6">
              <div>
                <label
                  htmlFor="fullName"
                  className="block text-white font-medium mb-1"
                >
                  Full Name:
                </label>
                <input
                  id="fullName"
                  type="text"
                  placeholder="Enter your name"
                  className="w-full px-4 py-2 border border-purple-300 bg-transparent rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500 text-white"
                />
              </div>
              <div>
                <label
                  htmlFor="email"
                  className="block text-white font-medium mb-1"
                >
                  Email:
                </label>
                <input
                  id="email"
                  type="email"
                  placeholder="Enter your email"
                  className="w-full px-4 py-2 border border-purple-300 bg-transparent rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500 text-white"
                />
              </div>
              <div>
                <label
                  htmlFor="message"
                  className="block text-white font-medium mb-1"
                >
                  Message:
                </label>
                <textarea
                  id="message"
                  placeholder="Write your message"
                  rows={4}
                  className="w-full px-4 py-2 border border-purple-300 bg-transparent rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500 text-white"
                />
              </div>
              <button
                type="submit"
                className="w-full py-3 bg-purple-600 text-white font-bold rounded-md hover:bg-purple-700 transition"
              >
                Submit
              </button>
            </form>
          </div>
        </div>
      </section>
      <div>
      <Footer />

      </div>
    </div>
  );
};

export default ContactUs;
