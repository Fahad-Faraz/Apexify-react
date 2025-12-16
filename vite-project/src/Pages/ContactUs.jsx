import React from "react";
import { FaFacebookF, FaTwitter, FaInstagram } from "react-icons/fa";
import { motion } from "framer-motion";

const ContactUs = () => {
  return (
    <section className="w-full bg-white py-20">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 px-6 md:px-8">

        
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="bg-white p-8 sm:p-10 rounded-xl shadow-xl"
        >
          <h4 className="text-blue-600 font-semibold tracking-wide text-xl xl:text-base">

            HAVE QUESTIONS?
          </h4>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mt-2">
            Send us a Message
          </h2>

          <form className="mt-8 sm:mt-10 space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <input
                type="text"
                placeholder="Name"
                className="border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-600 py-3 px-4 rounded-md transition w-full"
              />
              <input
                type="text"
                placeholder="Phone"
                className="border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-600 py-3 px-4 rounded-md transition w-full"
              />
            </div>

            <input
              type="email"
              placeholder="Email"
              className="w-full border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-600 py-3 px-4 rounded-md transition"
            />
            <textarea
              placeholder="Message"
              className="w-full border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-600 py-3 px-4 rounded-md h-32 resize-none transition"
            ></textarea>

            <button
              type="submit"
              className="w-full mt-4 sm:mt-6 bg-blue-600 hover:bg-blue-700 text-white py-3 sm:py-4 rounded-xl flex items-center justify-center gap-3 font-medium transition transform hover:-translate-y-1 duration-300"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth="1.5"
                stroke="currentColor"
                className="w-5 h-5 sm:w-6 sm:h-6"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12l15-8.25L15 12l4.5 8.25L4.5 12zm10.5 0H9" />
              </svg>
              Get in Touch
            </button>
          </form>
        </motion.div>

        
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="flex flex-col justify-center"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">
            Contact Information
          </h2>
          <p className="mt-4 text-gray-600 text-base sm:text-lg">
            Have questions or ready to start your project?<br />
            Reach out to our team, and let’s bring your vision to life.
          </p>

          <div className="mt-10 space-y-6 text-gray-700">
            <div>
              <h3 className="font-semibold text-gray-900">Phone</h3>
              <p className="mt-1 text-lg">+1 (682) 600-4502</p>
            </div>
            <div>
              <h3 className="font-semibold text-gray-900">Official Email</h3>
              <p className="mt-1 text-lg">info@apexifytechnologies.com</p>
            </div>
          </div>

          
          <div className="mt-10 flex space-x-4">
            <a
              href="#"
              aria-label="Facebook"
              className="flex items-center justify-center w-14 h-14 rounded-full bg-blue-600 text-white hover:bg-blue-700 transition"
            >
              <FaFacebookF />
            </a>
            <a
              href="#"
              aria-label="Twitter"
              className="flex items-center justify-center w-14 h-14 rounded-full bg-blue-500 text-white hover:bg-blue-600 transition"
            >
              <FaTwitter />
            </a>
            <a
              href="#"
              aria-label="Instagram"
              className="flex items-center justify-center w-14 h-14 rounded-full bg-pink-500 text-white hover:bg-pink-600 transition"
            >
              <FaInstagram />
            </a>
          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default ContactUs;
