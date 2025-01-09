'use client';

import dynamic from 'next/dynamic';
import { useState, useEffect } from "react";
import Lottie from 'lottie-react';
import animationData from '../../../../public/animation/c1.json'

const Header = dynamic(() => import("@/app/Component/Header/Header"), {
  ssr: false
});

const Footer = dynamic(() => import("@/app/Component/Footer/Footer"), {
  ssr: false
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
      <Header />

      <section className="w-full bg-black px-4 lg:px-32 flex-grow">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 py-12">
          <div className="flex flex-col justify-center text-center lg:text-left">
            <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Let's Get in <span className="text-purple-500">Touch!</span>
            </h1>
            <p className="text-white opacity-65">
              Have a question or need assistance? Reach out to us via email,
              phone, or the contact form below. We're eager to assist you. Nice
              hearing from you!
            </p>
            <Lottie
        animationData={animationData}
        loop
        autoplay
        style={{ width: '70%', height: '60%' }}
      />
          </div>

          <div className="rounded-lg p-6 md:p-8">
            <form className="space-y-6">
              <div>
                <label htmlFor="fullName" className="block text-white font-medium mb-1">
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
                <label htmlFor="email" className="block text-white font-medium mb-1">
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
                <label htmlFor="message" className="block text-white font-medium mb-1">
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
                className="w-full py-3 bg-purple-600 text-white font-bold rounded-md hover:bg-purple-600 transition"
              >
                Submit
              </button>
            </form>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default ContactUs;