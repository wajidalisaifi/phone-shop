
import React from "react";
import { Link } from "react-router-dom";

const About = () => {
  return (
    <div className="bg-gray-50 min-h-screen">

      {/* Hero Section */}
      <section className="bg-gray-900 text-black py-20 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <h1 className="text-white text-4xl md:text-5xl font-bold mb-5">
            About Us
          </h1>
          <p className="text-white max-w-2xl mx-auto text-lg">
            Welcome to Moradabad Phone Shop, your trusted destination
            for the latest smartphones and technology.
          </p>
        </div>
      </section>

      {/* About Section */}
      <section className="max-w-6xl mx-auto px-4 py-16">
        <div className="grid md:grid-cols-2 gap-12 items-center">

          <div>
            <img
              src="https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=800"
              alt="Smartphone"
              className="w-full h-80 object-cover rounded-2xl shadow-lg"
            />
          </div>

          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-5">
              Who We Are
            </h2>

            <p className="text-gray-600 leading-7 mb-4">
              Moradabad Phone Shop is an online shopping platform
              where customers can explore different smartphones
              and find products according to their needs.
            </p>

            <p className="text-gray-600 leading-7 mb-6">
              Our goal is to provide a simple, convenient and
              enjoyable shopping experience with quality products
              and reliable customer support.
            </p>

            <Link
              to="/product"
              className="inline-block bg-gray-900 text-white px-7 py-3 rounded-lg hover:bg-gray-700 transition"
            >
              Explore Products
            </Link>
          </div>

        </div>
      </section>

      {/* Mission and Vision */}
      <section className="bg-white py-16 px-4">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-8">

          <div className="p-8 bg-gray-50 rounded-xl shadow-sm">
            <h2 className="text-2xl font-bold mb-4">
              Our Mission
            </h2>
            <p className="text-gray-600 leading-7">
              Our mission is to make smartphone shopping easy,
              accessible and convenient for everyone.
            </p>
          </div>

          <div className="p-8 bg-gray-50 rounded-xl shadow-sm">
            <h2 className="text-2xl font-bold mb-4">
              Our Vision
            </h2>
            <p className="text-gray-600 leading-7">
              Our vision is to build a trusted online platform
              that provides a great shopping experience to customers.
            </p>
          </div>

        </div>
      </section>

      {/* Why Choose Us */}
      <section className="max-w-6xl mx-auto px-4 py-16">
        <h2 className="text-3xl font-bold text-center mb-10">
          Why Choose Us?
        </h2>

        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-8">

          <div className="bg-white p-7 rounded-xl shadow-sm text-center">
            <div className="text-4xl mb-4">📱</div>
            <h3 className="font-bold text-xl mb-3">
              Latest Smartphones
            </h3>
            <p className="text-gray-600">
              Explore smartphones from different brands.
            </p>
          </div>

          <div className="bg-white p-7 rounded-xl shadow-sm text-center">
            <div className="text-4xl mb-4">🛒</div>
            <h3 className="font-bold text-xl mb-3">
              Easy Shopping
            </h3>
            <p className="text-gray-600">
              Enjoy a simple and user-friendly shopping experience.
            </p>
          </div>

          <div className="bg-white p-7 rounded-xl shadow-sm text-center">
            <div className="text-4xl mb-4">🎧</div>
            <h3 className="font-bold text-xl mb-3">
              Customer Support
            </h3>
            <p className="text-gray-600">
              We aim to provide helpful customer support.
            </p>
          </div>

        </div>
      </section>

    </div>
  );
};

export default About;
