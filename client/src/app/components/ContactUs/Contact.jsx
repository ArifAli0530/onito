import React from 'react';
import { FaInstagram, FaLinkedin, FaFacebook } from 'react-icons/fa';


const Contact = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-yellow-50 via-white to-green-50 p-6 flex items-center justify-center">
      <div className="w-full max-w-5xl bg-white rounded-2xl shadow-lg p-8 grid md:grid-cols-2 gap-10">
        
        {/* Left Info Section */}
        <div className="space-y-6">
          <h2 className="text-4xl font-extrabold text-green-700">Get in Touch</h2>
          <p className="text-gray-600">
            We supply farm-fresh onions and potatoes at wholesale prices. For bulk orders or inquiries, contact us directly or fill the form.
          </p>

          <div>
            <h4 className="font-semibold text-lg text-gray-700">Branch Address:</h4>
            <p className="text-gray-600">Onito Wholesale Mart,<br /> Sarang Road , Sonipat, Haryana, India</p>
            <p className='text-gray-600'>Pincode: 131001 </p>
          </div>

          <div>
            <h4 className="font-semibold text-lg text-gray-700">Phone:</h4>
            <p className="text-gray-600">+91 8930010824</p>
          </div>

          <div>
            <h4 className="font-semibold text-lg text-gray-700">Email:</h4>
            <p className="text-gray-600">support@onito.com</p>
          </div>
          <div>
            <div className="flex space-x-4 mt-6 text-3xl text-green-700">
              <a href="https://instagram.com/yourprofile" target="_blank" rel="noopener noreferrer">
                <FaInstagram className="hover:text-pink-500 transition" />
              </a>
              <a href="https://linkedin.com/in/yourprofile" target="_blank" rel="noopener noreferrer">
                <FaLinkedin className="hover:text-blue-600 transition" />
              </a>
              <a href="https://facebook.com/yourpage" target="_blank" rel="noopener noreferrer">
                <FaFacebook className="hover:text-blue-500 transition" />
              </a>
            </div>
          </div>
        </div>

        {/* Right Form Section */}
        <div className="bg-gray-50 rounded-xl p-6 shadow-inner">
          <form className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Your Name</label>
              <input
                type="text"
                placeholder="Full Name"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
              <input
                type="email"
                placeholder="your@email.com"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Message</label>
              <textarea
                rows="4"
                placeholder="Your message..."
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400"
              ></textarea>
            </div>
            <button
              type="submit"
              className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-2 rounded-lg shadow-md transition"
            >
              Send Message
            </button>
          </form>
        </div>

      </div>
    </div>
  );
};

export default Contact;
