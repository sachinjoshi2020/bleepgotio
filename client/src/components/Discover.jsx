import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import shopbelt from '../assets/images/shopbelt.png';
import create from '../assets/images/create.png';
import avtar from '../assets/images/avtar.png';

gsap.registerPlugin(ScrollTrigger);

const Discover = () => {
  useEffect(() => {
    // Animate the image of the shopbelt
    gsap.fromTo(
      '.animate-shopbelt',
      { opacity: 0, x: -200 },
      {
        opacity: 1,
        x: 0,
        scrollTrigger: {
          trigger: '.animate-shopbelt',
          start: 'top 80%',
          end: 'top 30%',
          scrub: 1,
        },
      }
    );

    // Animate the create image (floating effect)
    gsap.fromTo(
      '.animate-create',
      { opacity: 0, y: -100 },
      {
        opacity: 1,
        y: 0,
        scrollTrigger: {
          trigger: '.animate-create',
          start: 'top 75%',
          end: 'top 30%',
          scrub: 1,
        },
      }
    );

    // Animate the avatar image (floating effect)
    gsap.fromTo(
      '.animate-avtar',
      { opacity: 0, y: 100 },
      {
        opacity: 1,
        y: 0,
        scrollTrigger: {
          trigger: '.animate-avtar',
          start: 'top 70%',
          end: 'top 30%',
          scrub: 1,
        },
      }
    );

    // Animate the text content (fade and move effect)
    gsap.fromTo(
      '.animate-text',
      { opacity: 0, y: 50 },
      {
        opacity: 1,
        y: 0,
        scrollTrigger: {
          trigger: '.animate-text',
          start: 'top 80%',
          end: 'top 30%',
          scrub: 1,
        },
      }
    );

    // Animate the button (scale effect)
    gsap.fromTo(
      '.animate-button',
      { opacity: 0, scale: 0.5 },
      {
        opacity: 1,
        scale: 1,
        scrollTrigger: {
          trigger: '.animate-button',
          start: 'top 70%',
          end: 'top 30%',
          scrub: 1,
        },
      }
    );
  }, []);

  return (
    <div className="w-screen h-screen flex  items-center justify-center relative" style={{ background: "#FFE2EB" }}>
      
      {/* Image Section */}
      <div className="relative w-full flex justify-center">
        <img
          src={shopbelt}
          className="w-[500px]  h-auto object-cover animate-shopbelt"
          alt="Shopbelt"
        />

        {/* Create image */}
        {/* <div className="w-40 sm:w-48 md:w-96 flex justify-center items-center h-40 sm:h-56 md:h-96 bottom-28 sm:bottom-36 md:bottom-40 left-1 absolute animate-create">
          <img src={create} className="w-24 sm:w-32 md:w-48 rounded-full object-cover" alt="Create" />
        </div> */}

        {/* Avatar image */}
        {/* <div className="w-16 sm:w-20 md:w-24 h-16 sm:h-20 md:h-24 flex justify-center items-center bottom-36 sm:bottom-40 md:bottom-44 left-8 sm:left-12 md:left-16 absolute overflow-hidden animate-avtar">
          <img src={avtar} className="w-full h-full rounded-full object-cover" alt="Avatar" />
        </div> */}
      </div>

      {/* Text Section */}
      <div className="w-full flex flex-col gap-4 sm:gap-5 items-center animate-text px-4 sm:px-8">
        <h1 className="text-center text-4xl sm:text-5xl md:text-6xl font-bold text-[#C32F00]">
          See it, make it, <br /> try it, do it
        </h1>

        <p className="text-center text-xl sm:text-2xl md:text-3xl text-[#C32F00]">
          The best part of BleepGoT is discovering <br /> new things and ideas from people <br /> around the world.
        </p>

        {/* Explore Button */}
        <button className="px-8 py-4 sm:px-9 sm:py-5 w-36 sm:w-40 bg-red-700 text-white rounded-full hover:bg-red-800 animate-button">
          Explore
        </button>
      </div>
    </div>
  );
};

export default Discover;
