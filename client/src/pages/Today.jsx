import React, { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Todaycp from '../components/Todaycp';
import fl from '../assets/images/fl.avif';
import { FaCheckCircle, FaArrowDown } from 'react-icons/fa';

// Register ScrollTrigger plugin
gsap.registerPlugin(ScrollTrigger);

const Today = () => {
  useEffect(() => {
    // Header animation with refined timing and easing
    gsap.fromTo(
      '.today-header',
      { opacity: 0, y: -50 },
      {
        opacity: 1,
        y: 0,
        duration: 1.5,
        ease: 'power4.out',
        scrollTrigger: {
          trigger: '.today-header',
          start: 'top 85%',
          toggleActions: 'play none none reverse',
        },
      }
    );

    // Grid items animation with subtle stagger and scale
    gsap.fromTo(
      '.todaycp',
      { opacity: 0, y: 60, scale: 0.95 },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 1.2,
        stagger: 0.2,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.today-grid',
          start: 'top 75%',
          toggleActions: 'play none none reverse',
        },
      }
    );

    // Footer animation with smooth entrance
    gsap.fromTo(
      '.today-footer',
      { opacity: 0, y: 30 },
      {
        opacity: 1,
        y: 0,
        duration: 1.3,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.today-footer',
          start: 'top 85%',
          toggleActions: 'play none none reverse',
        },
      }
    );
  }, []);

  const todayDate = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  return (
    <section className="min-h-screen bg-gradient-to-br from-white via-gray-50 to-indigo-50 flex flex-col items-center py-16 px-6">
      {/* Header Section */}
      <header className="today-header text-center mb-20 max-w-3xl mx-auto">
        <span className="text-sm md:text-base uppercase tracking-widest text-gray-500 font-medium">
          {todayDate}
        </span>
        <h1 className="mt-4 text-4xl md:text-5xl font-extrabold text-indigo-800 leading-tight">
          Daily Inspiration Hub
        </h1>
        <p className="mt-4 text-base md:text-lg text-gray-600 font-light leading-relaxed">
          Elevate your day with curated insights designed to inspire, motivate, and empower.
        </p>
        <FaArrowDown className="mt-8 text-indigo-600 text-xl animate-pulse" />
      </header>

      {/* Inspiration Grid */}
      <div className="today-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 w-full max-w-7xl mx-auto">
        {[
          { img: fl, text: 'Timeless Elegance' },
          { img: fl, text: 'Harmonious Balance' },
          { img: fl, text: 'Quiet Reflection' },
          { img: fl, text: 'Serene Moments' },
          { img: fl, text: 'Radiant Energy' },
          { img: fl, text: 'Enduring Grace' },
        ].map((item, index) => (
          <Todaycp
            key={index}
            img={item.img}
            textContent={item.text}
            className="todaycp shadow-lg hover:shadow-xl transition-shadow duration-300 rounded-lg"
          />
        ))}
      </div>

      {/* Footer Section */}
      <footer className="today-footer mt-24 text-center flex flex-col items-center gap-6">
        <FaCheckCircle className="text-3xl text-indigo-500" />
        <p className="text-lg text-gray-600 font-medium">Today's Highlights Complete</p>
        <p className="text-xl font-semibold text-indigo-700 max-w-lg">
          Return tomorrow for a new collection of inspiring ideas and perspectives.
        </p>
        <button className="mt-6 px-8 py-3 bg-indigo-700 text-white text-sm font-semibold rounded-full hover:bg-indigo-800 focus:ring-4 focus:ring-indigo-200 transition-all duration-300 shadow-md">
          Explore Archives
        </button>
      </footer>
    </section>
  );
};

export default Today;