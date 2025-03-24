import React from 'react';
import Footer from '../components/Footer';

const About = () => {
  return (
    <div className="w-full min-h-screen bg-gray-50 flex flex-col items-center py-10 px-6">
      {/* About Section Header */}
      <div className="text-center mb-10">
        <h1 className="text-4xl font-bold text-gray-800 mb-4">About Us</h1>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          We are a passionate team committed to bringing creative, stunning visuals and useful tools to help
          our users. We believe in providing high-quality resources to inspire your creative journey.
        </p>
      </div>

      {/* Mission Statement */}
      <div className="w-full max-w-4xl bg-white p-8 rounded-lg shadow-lg mb-12">
        <h2 className="text-2xl font-semibold text-gray-800 mb-4">Our Mission</h2>
        <p className="text-lg text-gray-600">
          Our mission is to provide curated content and tools that allow individuals to unlock their full creative
          potential. We believe in the power of design, technology, and the community to bring meaningful change.
        </p>
      </div>

      {/* Images and Photos */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-5xl mb-10">
        <div className="bg-white rounded-lg overflow-hidden shadow-lg">
          <img src="https://via.placeholder.com/300x200" alt="Creative Image 1" className="w-full h-48 object-cover" />
          <div className="p-4">
            <h3 className="font-semibold text-lg">Creative Designs</h3>
            <p className="text-sm text-gray-500">Explore our wide range of designs that are perfect for your next project.</p>
          </div>
        </div>

        <div className="bg-white rounded-lg overflow-hidden shadow-lg">
          <img src="https://via.placeholder.com/300x200" alt="Creative Image 2" className="w-full h-48 object-cover" />
          <div className="p-4">
            <h3 className="font-semibold text-lg">Inspiring Content</h3>
            <p className="text-sm text-gray-500">Get inspired by our curated collection of stunning visuals and artwork.</p>
          </div>
        </div>

        <div className="bg-white rounded-lg overflow-hidden shadow-lg">
          <img src="https://via.placeholder.com/300x200" alt="Creative Image 3" className="w-full h-48 object-cover" />
          <div className="p-4">
            <h3 className="font-semibold text-lg">Tools for Creatives</h3>
            <p className="text-sm text-gray-500">Access high-quality tools and resources to enhance your creative projects.</p>
          </div>
        </div>
      </div>

      {/* Call to Action Buttons */}
      <div className="flex gap-6 justify-center mb-12">
        <button className="px-6 py-3 bg-blue-500 text-white rounded-md hover:bg-blue-600 transition-all duration-300">
          Learn More About Us
        </button>
        <button className="px-6 py-3 bg-green-500 text-white rounded-md hover:bg-green-600 transition-all duration-300">
          Get Started Now
        </button>
      </div>

      {/* Testimonials Section */}
      <div className="w-full max-w-4xl bg-white p-8 rounded-lg shadow-lg mb-12">
        <h2 className="text-2xl font-semibold text-gray-800 mb-4">What Our Users Say</h2>
        <div className="flex gap-8">
          <div className="text-center w-1/3">
            <img
              src="https://via.placeholder.com/80"
              alt="User 1"
              className="w-20 h-20 rounded-full mx-auto mb-4"
            />
            <p className="font-semibold text-gray-800">John Doe</p>
            <p className="text-gray-500">"This platform is incredible! It has everything I need for my design projects."</p>
          </div>

          <div className="text-center w-1/3">
            <img
              src="https://via.placeholder.com/80"
              alt="User 2"
              className="w-20 h-20 rounded-full mx-auto mb-4"
            />
            <p className="font-semibold text-gray-800">Jane Smith</p>
            <p className="text-gray-500">"I love the creativity and support this platform offers. It really pushes me to do more."</p>
          </div>

          <div className="text-center w-1/3">
            <img
              src="https://via.placeholder.com/80"
              alt="User 3"
              className="w-20 h-20 rounded-full mx-auto mb-4"
            />
            <p className="font-semibold text-gray-800">Emily Johnson</p>
            <p className="text-gray-500">"Amazing resources and tools. I recommend it to every designer and content creator."</p>
          </div>
        </div>
      </div>

      {/* Footer Section */}
      <Footer/>
    </div>
  );
};

export default About;
