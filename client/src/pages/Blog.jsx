import React from 'react';
import { FaRegNewspaper, FaFacebookF, FaTwitter, FaInstagram } from 'react-icons/fa';

const Blog = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100 font-sans">
      {/* Header Section */}
      <header className="text-center py-20 bg-gradient-to-r from-indigo-600 via-purple-500 to-pink-500 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/white-diamond.png')] opacity-10"></div>
        <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight animate-fade-in">
          Welcome to Our Blog
        </h1>
        <p className="mt-4 text-xl md:text-2xl opacity-90 max-w-2xl mx-auto">
          Dive into the latest trends, expert insights, and actionable tips to inspire your journey.
        </p>
        <FaRegNewspaper className="mt-6 mx-auto text-4xl animate-bounce" />
      </header>

      {/* Featured Posts Section */}
      <section className="mt-20 px-6 md:px-12">
        <h2 className="text-4xl font-bold text-center text-gray-800 mb-12">Featured Posts</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
          {/* Featured Post 1 */}
          <div className="bg-white p-6 rounded-2xl shadow-xl hover:shadow-2xl transform hover:-translate-y-2 transition-all duration-300">
            <img
              src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60"
              alt="Post 1"
              className="w-full h-56 object-cover rounded-lg"
            />
            <h3 className="mt-6 text-2xl font-semibold text-gray-800">How to Grow Your Business in 2025</h3>
            <p className="mt-3 text-gray-600 line-clamp-3">
              Discover actionable strategies for growing your business in the ever-evolving market of 2025.
            </p>
            <a href="/post/1" className="text-indigo-600 hover:text-indigo-800 font-medium mt-4 inline-block">
              Read More →
            </a>
          </div>

          {/* Featured Post 2 */}
          <div className="bg-white p-6 rounded-2xl shadow-xl hover:shadow-2xl transform hover:-translate-y-2 transition-all duration-300">
            <img
              src="https://images.unsplash.com/photo-1552664730-d307ca884978?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60"
              alt="Post 2"
              className="w-full h-56 object-cover rounded-lg"
            />
            <h3 className="mt-6 text-2xl font-semibold text-gray-800">5 Marketing Strategies to Boost Engagement</h3>
            <p className="mt-3 text-gray-600 line-clamp-3">
              Explore the most effective marketing strategies that drive user engagement and build brand loyalty.
            </p>
            <a href="/post/2" className="text-indigo-600 hover:text-indigo-800 font-medium mt-4 inline-block">
              Read More →
            </a>
          </div>

          {/* Featured Post 3 */}
          <div className="bg-white p-6 rounded-2xl shadow-xl hover:shadow-2xl transform hover:-translate-y-2 transition-all duration-300">
            <img
              src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60"
              alt="Post 3"
              className="w-full h-56 object-cover rounded-lg"
            />
            <h3 className="mt-6 text-2xl font-semibold text-gray-800">The Future of Remote Work</h3>
            <p className="mt-3 text-gray-600 line-clamp-3">
              Get insights into how remote work is shaping the future of business and what it means for employees.
            </p>
            <a href="/post/3" className="text-indigo-600 hover:text-indigo-800 font-medium mt-4 inline-block">
              Read More →
            </a>
          </div>
        </div>
      </section>

      {/* Blog Post Previews Section */}
      <section className="mt-20 px-6 md:px-12">
        <h2 className="text-4xl font-bold text-center text-gray-800 mb-12">Latest Posts</h2>
        <div className="space-y-12">
          {/* Post 1 */}
          <div className="flex flex-col md:flex-row bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300">
            <img
              src="https://images.unsplash.com/photo-1542744173-05336fcc7ad4?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=60"
              alt="Post 1"
              className="w-full md:w-1/3 object-cover rounded-lg"
            />
            <div className="md:ml-6 mt-6 md:mt-0">
              <h3 className="text-2xl font-semibold text-gray-800">The Importance of SEO in 2025</h3>
              <p className="mt-3 text-gray-600 line-clamp-2">
                Learn why SEO remains a cornerstone for digital marketing success and how to optimize for the future.
              </p>
              <a href="/post/4" className="text-indigo-600 hover:text-indigo-800 font-medium mt-4 inline-block">
                Read More →
              </a>
            </div>
          </div>

          {/* Post 2 */}
          <div className="flex flex-col md:flex-row bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300">
            <img
              src="https://images.unsplash.com/photo-1552664730-d307ca884978?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=60"
              alt="Post 2"
              className="w-full md:w-1/3 object-cover rounded-lg"
            />
            <div className="md:ml-6 mt-6 md:mt-0">
              <h3 className="text-2xl font-semibold text-gray-800">Building a Strong Brand Identity</h3>
              <p className="mt-3 text-gray-600 line-clamp-2">
                A strong brand identity helps differentiate your business in a competitive market. Here’s how to build one.
              </p>
              <a href="/post/5" className="text-indigo-600 hover:text-indigo-800 font-medium mt-4 inline-block">
                Read More →
              </a>
            </div>
          </div>

          {/* Post 3 */}
          <div className="flex flex-col md:flex-row bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300">
            <img
              src="https://images.unsplash.com/photo-1506784365847-bbad349165e1?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=60"
              alt="Post 3"
              className="w-full md:w-1/3 object-cover rounded-lg"
            />
            <div className="md:ml-6 mt-6 md:mt-0">
              <h3 className="text-2xl font-semibold text-gray-800">How to Build Customer Loyalty</h3>
              <p className="mt-3 text-gray-600 line-clamp-2">
                Retention is key to long-term success. Learn strategies to build customer loyalty in any industry.
              </p>
              <a href="/post/6" className="text-indigo-600 hover:text-indigo-800 font-medium mt-4 inline-block">
                Read More →
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="mt-20 bg-gray-200 py-16">
        <h2 className="text-4xl font-bold text-center text-gray-800 mb-8">Browse by Category</h2>
        <div className="flex flex-wrap justify-center gap-8">
          {['Marketing', 'Business', 'Technology', 'Entrepreneurship'].map((category) => (
            <a
              key={category}
              href={`/category/${category.toLowerCase()}`}
              className="text-xl text-gray-800 bg-white px-6 py-3 rounded-full shadow-md hover:bg-indigo-600 hover:text-white transition-all duration-300"
            >
              {category}
            </a>
          ))}
        </div>
      </section>

      {/* Newsletter Call to Action */}
      <section className="mt-20 bg-gradient-to-r from-indigo-600 to-purple-600 py-16 text-center text-white">
        <h2 className="text-4xl font-semibold">Join Our Newsletter</h2>
        <p className="mt-4 text-lg max-w-xl mx-auto">
          Subscribe to receive the latest articles, expert tips, and exclusive content straight to your inbox.
        </p>
        <div className="mt-8 flex justify-center gap-4">
          <input
            type="email"
            placeholder="Enter your email"
            className="px-6 py-3 w-full max-w-md rounded-full text-gray-800 focus:outline-none focus:ring-2 focus:ring-purple-300"
          />
          <button className="px-8 py-3 bg-white text-indigo-600 rounded-full font-semibold hover:bg-indigo-100 transition-all duration-300">
            Subscribe
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 py-10 text-white text-center">
        <div className="flex justify-center gap-8 mb-6">
          <a href="https://facebook.com" className="hover:text-indigo-400 transition-colors"><FaFacebookF size={28} /></a>
          <a href="https://twitter.com" className="hover:text-indigo-400 transition-colors"><FaTwitter size={28} /></a>
          <a href="https://instagram.com" className="hover:text-indigo-400 transition-colors"><FaInstagram size={28} /></a>
        </div>
        <p className="text-sm opacity-75">© {new Date().getFullYear()} Your Blog. All rights reserved.</p>
        <p className="mt-2 text-sm">Crafted with passion by the xAI team.</p>
      </footer>
    </div>
  );
};

export default Blog;