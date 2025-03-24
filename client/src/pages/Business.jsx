import React, { useEffect } from 'react';
import gsap from 'gsap';
import img from '../assets/images/cards/one.jpg'
import two from '../assets/images/cards/two.jpg'
import three from '../assets/images/cards/three.jpg'
import { FaUsers, FaRocket, FaCogs } from 'react-icons/fa';

const Business = () => {
  useEffect(() => {
    // GSAP animation for the title
    gsap.fromTo(
      '.title',
      { opacity: 0, y: -50 },
      { opacity: 1, y: 0, duration: 1, ease: 'power4.out' }
    );

    // GSAP animations for the grid items
    gsap.fromTo(
      '.grid-item',
      { opacity: 0, y: 50 },
      {
        opacity: 1,
        y: 0,
        duration: 1.5,
        ease: 'power4.out',
        stagger: 0.2, // Adds a delay between each grid item
      }
    );
  }, []);

  return (
    <div className='flex justify-center items-center flex-col gap-16 pb-10'>
      {/* Title Section */}
      <h1 className='text-5xl font-bold text-center mt-10 opacity-60 title'>
        Grow your business on <br /> Bleepgot
      </h1>

      {/* Introduction Section */}
      <div className="text-center mx-4 md:w-3/4 lg:w-2/3">
        <p className="text-xl text-gray-700 mt-6">
          Bleepgot offers businesses a unique opportunity to expand their reach and grow with our tailored solutions.
          Whether you’re a startup or an established enterprise, our platform provides powerful tools that help you manage and scale your business.
        </p>
      </div>

      {/* Features Section */}
      <div className="grid sm:grid-cols-1 md:grid-cols-3 gap-10 mt-10 mx-4">
        <div className="flex flex-col items-center text-center">
          <FaUsers className="text-4xl text-blue-500" />
          <h3 className="text-xl font-semibold mt-4">Grow Your Audience</h3>
          <p className="text-gray-600 mt-2">
            Expand your reach and connect with a larger audience through targeted marketing strategies and analytics.
          </p>
        </div>
        <div className="flex flex-col items-center text-center">
          <FaRocket className="text-4xl text-red-500" />
          <h3 className="text-xl font-semibold mt-4">Scale Faster</h3>
          <p className="text-gray-600 mt-2">
            Take your business to the next level with fast, reliable scaling options that grow alongside your company.
          </p>
        </div>
        <div className="flex flex-col items-center text-center">
          <FaCogs className="text-4xl text-green-500" />
          <h3 className="text-xl font-semibold mt-4">Streamline Operations</h3>
          <p className="text-gray-600 mt-2">
            Automate key processes and optimize your workflow with our easy-to-use tools and integrations.
          </p>
        </div>
      </div>

      {/* Main Image Grid Section */}
      <div className='grid gap-5 w-full sm:w-[600px] md:w-[900px] lg:w-[1200px] xl:w-[1300px]' style={{
        gridTemplateColumns: 'repeat(2, 1fr)',
        gridTemplateRows: '300px 300px',
      }}>
        <div
          className='bg-gradient-to-r from-violet-200 to-fuchsia-200 rounded-3xl grid-item overflow-hidden'
          style={{ borderTopLeftRadius: '150px' }}
        >
          <img src={img} alt="" className='w-full h-full object-cover'/>
        </div>
        <div className='bg-gradient-to-r from-cyan-100 to-blue-100 rounded-3xl grid-item overflow-hidden'>
          <img src={two} alt="" className='w-full h-full object-cover' />
        </div>
        <div className='bg-gradient-to-r from-purple-100 to-pink-100 rounded-3xl grid-item overflow-hidden'>
          <img src={three} alt=""className='w-full h-full object-cover' />
        </div>
        <div
          className='bg-gradient-to-r from-sky-100 to-indigo-100 rounded-3xl grid-item overflow-hidden'
          style={{ borderBottomRightRadius: '150px' }}
        >
          <img src={three} alt=""className='w-full h-full object-cover' />
        </div>
      </div>

      {/* Call to Action Section */}
      <div className="text-center mt-16 px-4">
        <h2 className="text-3xl font-semibold text-gray-800">Get Started Today!</h2>
        <p className="text-lg text-gray-600 mt-4">
          Join thousands of businesses already scaling with Bleepgot. Take the first step towards success by signing up today!
        </p>
        <button className="mt-6 px-8 py-3 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-all duration-300">
          Sign Up Now
        </button>
      </div>

      {/* Testimonials Section */}
      <div className="mt-20 text-center">
        <h2 className="text-3xl font-semibold text-gray-800">What Our Users Say</h2>
        <div className="flex justify-center gap-10 mt-6">
          <div className="w-[300px] bg-gray-100 p-6 rounded-lg shadow-md">
            <p className="text-lg text-gray-600">
              "Bleepgot has transformed the way we approach business. The tools they offer helped us grow our audience significantly!"
            </p>
            <h3 className="mt-4 text-xl font-semibold">John Doe</h3>
            <p className="text-sm text-gray-500">CEO, Tech Innovators</p>
          </div>
          <div className="w-[300px] bg-gray-100 p-6 rounded-lg shadow-md">
            <p className="text-lg text-gray-600">
              "We saw incredible growth in our operations thanks to Bleepgot’s seamless platform. It truly is a game changer."
            </p>
            <h3 className="mt-4 text-xl font-semibold">Jane Smith</h3>
            <p className="text-sm text-gray-500">Marketing Director, Creative Solutions</p>
          </div>
        </div>
      </div>

      {/* Footer Section */}
      <footer className="mt-20 py-8 bg-gray-800 text-white text-center">
        <p>© 2025 Bleepgot. All rights reserved.</p>
        <div className="mt-4">
          <a href="/privacy" className="text-white hover:text-gray-400 mx-2">Privacy Policy</a>
          <a href="/terms" className="text-white hover:text-gray-400 mx-2">Terms of Service</a>
          <a href="/contact" className="text-white hover:text-gray-400 mx-2">Contact</a>
        </div>
      </footer>
    </div>
  );
};

export default Business;
