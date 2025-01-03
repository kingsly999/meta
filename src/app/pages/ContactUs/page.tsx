import Header from "@/app/Component/Header/Header";
import React from "react";
 
const ContactUs: React.FC = () => {
  return (
    <>
     <div className="bg-black sticky top-0 z-50">
        <Header/>

        </div>
    <div className="min-h-screen bg-[#AFB3FF] flex flex-col items-center">
       
      <section className="w-full bg-[#EBEFFF]  px-4 lg:px-32 rounded-b-[100px] relative">
        <div className="flex justify-center mb-8">
          <img
            src="/images/svg1.png"
            alt="Decorative SVG"
            className="h-[100px] w-auto sm:h-[120px] md:h-[150px] lg:h-[180px]"
          />
        </div>
 
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 relative">
          <div className="flex flex-col justify-center text-center lg:text-left">
            <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
              Let's Get in <span className="text-purple-500">Touch!</span>
            </h1>
            <p className="text-gray-600 mb-6">
              Have a question or need assistance? Reach out to us via email,
              phone, or the contact form below. We're eager to assist you. Nice
              hearing from you!
            </p>
            <div className="relative">
              <img
                src="/images/round-svg.png"
                alt="Decorative circle"
                className="absolute h-[200px] sm:h-[300px] lg:h-[450px] top-28 -left-20 z-10"
              />
              <img
                src="/images/line-svg.png"
                alt="Decorative lines"
                className="absolute h-[150px] sm:h-[250px] lg:h-[300px] top-16 left-40"
              />
              <img
                src="/images/ct-bg.png"
                alt="Person with binoculars"
                className="relative rounded-lg h-[250px] sm:h-[300px] md:h-[350px] lg:h-[400px] max-w-full z-20"
              />
            </div>
          </div>
 
          <div className=" rounded-lg p-6 md:p-8">
            <form className="space-y-6">
              <div>
                <label className="block text-gray-700 font-medium mb-1">
                  Full Name:
                </label>
                <input
                  type="text"
                  placeholder="Enter your name"
                  className="w-full px-4 py-2 border border-purple-300 bg-transparent rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
                />
              </div>
              <div>
                <label className="block text-gray-700 font-medium mb-1">
                  Email:
                </label>
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="w-full px-4 py-2 border border-purple-300 bg-transparent rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
                />
              </div>
              <div>
                <label className="block text-gray-700 font-medium mb-1">
                  Message:
                </label>
                <textarea
                  placeholder="Write your message"
                  rows={4}
                  className="w-full px-4 py-2 border border-purple-300 bg-transparent rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
                ></textarea>
              </div>
              <button
                type="submit"
                className="w-full py-3 bg-purple-500 text-white font-bold rounded-md hover:bg-purple-600 transition"
              >
                Submit
              </button>
            </form>
          </div>
        </div>
      </section>
 
      <section className="w-full bg-[#AFB3FF] py-12">
        <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 gap-8">
         
          <div className="flex flex-col items-start text-gray-800 text-center sm:text-left">
            <h3 className="text-xl font-bold mb-4">Head Office:</h3>
            <p className="mb-2">📞 +447473997191</p>
            <p className="mb-2">📧 sybexdesigns@gmail.com</p>
            <p>📍 2068 Boulevard Henri - Bourassa Est</p>
          </div>
 
          <div className="flex flex-col items-start text-gray-800 text-center sm:text-left">
            <h3 className="text-xl font-bold mb-4">Branch Office:</h3>
            <p className="mb-2">📞 +447473997191</p>
            <p className="mb-2">📧 sybexdesigns@gmail.com</p>
            <p>📍 2068 Boulevard Henri - Bourassa Est</p>
          </div>
        </div>
      </section>
    </div>
    </>
  );
};
 
export default ContactUs;