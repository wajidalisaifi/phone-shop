
import React, { useState } from "react";

const Contact = () => {

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    console.log("Contact Details:", formData);

    alert("Your message has been submitted!");

    setFormData({
      name: "",
      email: "",
      subject: "",
      message: ""
    });
  };

  return (
    <div className="bg-gray-50 min-h-screen">

      {/* Hero Section */}
      <section className="bg-gray-900 text-white py-16 px-4 text-center">
        <h1 className="text-4xl font-bold mb-4">
          Contact Us
        </h1>
        <p className="text-gray-300">
          Have any questions? We would love to hear from you.
        </p>
      </section>

      {/* Contact Section */}
      <section className="max-w-6xl mx-auto px-4 py-16">

        <div className="grid md:grid-cols-2 gap-10">

          {/* Contact Information */}
          <div>
            <h2 className="text-3xl font-bold mb-6">
              Get In Touch
            </h2>

            <p className="text-gray-600 mb-8 leading-7">
              If you have any questions about our products,
              orders or services, feel free to contact us.
              Our team will be happy to help you.
            </p>

            <div className="space-y-6">

              <div className="flex gap-4 items-center">
                <div className="bg-gray-900 text-white p-4 rounded-lg">
                  📍
                </div>
                <div>
                  <h3 className="font-bold">Our Location</h3>
                  <p className="text-gray-600">
                    Moradabad, Uttar Pradesh, India
                  </p>
                </div>
              </div>

              <div className="flex gap-4 items-center">
                <div className="bg-gray-900 text-white p-4 rounded-lg">
                  📧
                </div>
                <div>
                  <h3 className="font-bold">Email Address</h3>
                  <p className="text-gray-600">
                    support@example.com
                  </p>
                </div>
              </div>

              <div className="flex gap-4 items-center">
                <div className="bg-gray-900 text-white p-4 rounded-lg">
                  📞
                </div>
                <div>
                  <h3 className="font-bold">Phone Number</h3>
                  <p className="text-gray-600">
                    +91 9876543210
                  </p>
                </div>
              </div>

            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-white p-8 rounded-2xl shadow-md">

            <h2 className="text-2xl font-bold mb-6">
              Send Us a Message
            </h2>

            <form onSubmit={handleSubmit} className="space-y-5">

              <div>
                <label className="block mb-2 font-medium">
                  Your Name
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter your name"
                  required
                  className="w-full border border-gray-300 rounded-lg p-3 outline-none focus:border-gray-900"
                />
              </div>

              <div>
                <label className="block mb-2 font-medium">
                  Email Address
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter your email"
                  required
                  className="w-full border border-gray-300 rounded-lg p-3 outline-none focus:border-gray-900"
                />
              </div>

              <div>
                <label className="block mb-2 font-medium">
                  Subject
                </label>
                <input
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="Enter subject"
                  required
                  className="w-full border border-gray-300 rounded-lg p-3 outline-none focus:border-gray-900"
                />
              </div>

              <div>
                <label className="block mb-2 font-medium">
                  Message
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Write your message..."
                  rows="5"
                  required
                  className="w-full border border-gray-300 rounded-lg p-3 outline-none focus:border-gray-900 resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-gray-900 text-white py-3 rounded-lg font-semibold hover:bg-gray-700 transition"
              >
                Send Message
              </button>

            </form>

          </div>

        </div>

      </section>

    </div>
  );
};

export default Contact;
