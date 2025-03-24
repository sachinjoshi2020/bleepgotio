import { IoIosArrowDown } from 'react-icons/io';
import { FaTools, FaPaintBrush, FaRecycle } from 'react-icons/fa'; // Icons for categories
import Homeexplore from '../components/Homeexplore';
import Discover from '../components/Discover';
import Signup from '../components/Signup';
import Aboutbleepgot from '../components/Aboutbleepgot';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination, Navigation } from 'swiper/modules';
import img1 from '../assets/images/cards/one.jpg';
import img2 from '../assets/images/cards/two.jpg';
import img3 from '../assets/images/cards/three.jpg';

// Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';

const Home = () => {
  const diyImages = [img1, img2, img3];

  return (
    <section className="heroPage w-screen relative bg-gray-50 dark:bg-gray-900">
      {/* Hero Section */}
      <div className="w-screen relative overflow-hidden">
        <div className="w-screen h-screen flex flex-col items-center justify-center relative bg-gradient-to-br from-green-100 via-white to-green-50 dark:from-green-900 dark:via-gray-800 dark:to-green-800">
          <h1 className="text-5xl sm:text-7xl md:text-8xl text-center mt-20 font-extrabold text-green-800 dark:text-green-300 animate-fadeIn">
            Discover Your Next
          </h1>
          <h2 className="text-5xl sm:text-7xl md:text-8xl text-center text-green-700 dark:text-green-200 font-extrabold animate-fadeIn delay-200">
            DIY Masterpiece
          </h2>
          <p className="text-lg md:text-xl text-gray-600 dark:text-gray-300 max-w-3xl text-center mt-6 px-4 animate-fadeIn delay-400">
            Unleash your creativity with unique DIY projects that transform your home, spark joy, and inspire innovation. From beginner crafts to advanced builds, we’ve got everything you need to get started!
          </p>
          <div className="mt-10 flex gap-6 animate-fadeIn delay-600">
            <button className="bg-green-600 text-white px-10 py-4 rounded-full text-xl font-semibold hover:bg-green-700 transition-transform transform hover:scale-105 shadow-lg">
              Start Creating
            </button>
            <button className="border-2 border-green-600 text-green-600 px-10 py-4 rounded-full text-xl font-semibold hover:bg-green-600 hover:text-white transition-all shadow-md">
              Explore Ideas
            </button>
          </div>
          <div className="absolute bottom-10 animate-bounce">
            <IoIosArrowDown className="text-4xl text-green-700 dark:text-green-300" />
          </div>
        </div>

        {/* Featured DIY Showcase */}
        <div className="w-screen mt-20 p-6 md:p-12 bg-white dark:bg-gray-800">
          <h3 className="text-4xl md:text-5xl font-bold text-green-800 dark:text-green-200 text-center mb-10">
            Trending DIY Projects
          </h3>
          <Swiper
            slidesPerView={1}
            spaceBetween={30}
            autoplay={{ delay: 2500, disableOnInteraction: false }}
            pagination={{ clickable: true }}
            navigation={true}
            modules={[Autoplay, Pagination, Navigation]}
            breakpoints={{
              640: { slidesPerView: 2 },
              1024: { slidesPerView: 3 },
            }}
            className="mySwiper"
          >
            {diyImages.map((image, index) => (
              <SwiperSlide key={index}>
                <div className="relative group">
                  <img
                    src={image}
                    alt={`DIY Project ${index + 1}`}
                    className="w-full h-80 object-cover rounded-xl shadow-lg transition-transform transform group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-50 flex items-center justify-center transition-opacity rounded-xl">
                    <p className="text-white text-xl font-semibold opacity-0 group-hover:opacity-100 transition-opacity">
                      Explore This Project
                    </p>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>

        {/* Why DIY Section */}
        <div className="w-screen py-20 px-6 md:px-12 bg-green-50 dark:bg-green-900 text-center">
          <h3 className="text-4xl md:text-5xl font-bold text-green-800 dark:text-green-200 mb-8">
            Why Choose DIY?
          </h3>
          <p className="text-lg md:text-xl text-gray-600 dark:text-gray-300 max-w-4xl mx-auto mb-12">
            DIY is more than a hobby—it’s a way to express yourself, save money, and make your space truly yours. Here’s why millions love it!
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            <div className="p-8 bg-white dark:bg-gray-800 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
              <FaRecycle className="text-4xl text-green-600 mx-auto mb-4" />
              <h4 className="text-2xl font-semibold text-green-700 dark:text-green-300">Sustainable Living</h4>
              <p className="text-gray-600 dark:text-gray-400 mt-3">
                Repurpose old materials into stunning creations while reducing waste.
              </p>
            </div>
            <div className="p-8 bg-white dark:bg-gray-800 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
              <FaTools className="text-4xl text-green-600 mx-auto mb-4" />
              <h4 className="text-2xl font-semibold text-green-700 dark:text-green-300">Affordable Creativity</h4>
              <p className="text-gray-600 dark:text-gray-400 mt-3">
                Build beautiful decor and furniture without the hefty price tag.
              </p>
            </div>
            <div className="p-8 bg-white dark:bg-gray-800 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
              <FaPaintBrush className="text-4xl text-green-600 mx-auto mb-4" />
              <h4 className="text-2xl font-semibold text-green-700 dark:text-green-300">Personal Touch</h4>
              <p className="text-gray-600 dark:text-gray-400 mt-3">
                Design pieces that reflect your unique style and personality.
              </p>
            </div>
          </div>
        </div>

        {/* Categories Section */}
        <div className="w-screen py-20 px-6 md:px-12 bg-white dark:bg-gray-800">
          <h3 className="text-4xl md:text-5xl font-bold text-green-800 dark:text-green-200 text-center mb-12">
            Explore DIY Categories
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="p-6 bg-green-100 dark:bg-green-800 rounded-lg text-center hover:bg-green-200 dark:hover:bg-green-700 transition-colors">
              <h4 className="text-xl font-semibold text-green-700 dark:text-green-200">Home Decor</h4>
              <p className="text-gray-600 dark:text-gray-300 mt-2">Spruce up your space with custom creations.</p>
            </div>
            <div className="p-6 bg-green-100 dark:bg-green-800 rounded-lg text-center hover:bg-green-200 dark:hover:bg-green-700 transition-colors">
              <h4 className="text-xl font-semibold text-green-700 dark:text-green-200">Upcycling</h4>
              <p className="text-gray-600 dark:text-gray-300 mt-2">Turn trash into treasure with clever ideas.</p>
            </div>
            <div className="p-6 bg-green-100 dark:bg-green-800 rounded-lg text-center hover:bg-green-200 dark:hover:bg-green-700 transition-colors">
              <h4 className="text-xl font-semibold text-green-700 dark:text-green-200">Crafts</h4>
              <p className="text-gray-600 dark:text-gray-300 mt-2">Create gifts and art with your hands.</p>
            </div>
            <div className="p-6 bg-green-100 dark:bg-green-800 rounded-lg text-center hover:bg-green-200 dark:hover:bg-green-700 transition-colors">
              <h4 className="text-xl font-semibold text-green-700 dark:text-green-200">Gardening</h4>
              <p className="text-gray-600 dark:text-gray-300 mt-2">Grow beauty with DIY planters and more.</p>
            </div>
          </div>
        </div>

        {/* How to Start Section */}
        <div className="w-screen py-20 px-6 md:px-12 bg-gray-100 dark:bg-gray-700 text-center">
          <h3 className="text-4xl md:text-5xl font-bold text-green-800 dark:text-green-200 mb-12">
            How to Start Your DIY Journey
          </h3>
          <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="flex flex-col items-center">
              <div className="w-16 h-16 bg-green-600 text-white rounded-full flex items-center justify-center text-2xl font-bold">1</div>
              <h4 className="text-xl font-semibold text-green-700 dark:text-green-300 mt-4">Find Inspiration</h4>
              <p className="text-gray-600 dark:text-gray-300 mt-2">Browse our projects and pick one that excites you.</p>
            </div>
            <div className="flex flex-col items-center">
              <div className="w-16 h-16 bg-green-600 text-white rounded-full flex items-center justify-center text-2xl font-bold">2</div>
              <h4 className="text-xl font-semibold text-green-700 dark:text-green-300 mt-4">Gather Materials</h4>
              <p className="text-gray-600 dark:text-gray-300 mt-2">Use what you have or shop our recommended lists.</p>
            </div>
            <div className="flex flex-col items-center">
              <div className="w-16 h-16 bg-green-600 text-white rounded-full flex items-center justify-center text-2xl font-bold">3</div>
              <h4 className="text-xl font-semibold text-green-700 dark:text-green-300 mt-4">Create & Share</h4>
              <p className="text-gray-600 dark:text-gray-300 mt-2">Build it, snap a pic, and inspire others!</p>
            </div>
          </div>
        </div>

        {/* Testimonials Section */}
        <div className="w-screen py-20 px-6 md:px-12 bg-white dark:bg-gray-800">
          <h3 className="text-4xl md:text-5xl font-bold text-green-800 dark:text-green-200 text-center mb-12">
            What Our Community Says
          </h3>
          <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="p-6 bg-green-50 dark:bg-green-900 rounded-lg shadow-md">
              <p className="text-gray-600 dark:text-gray-300 italic">"This site gave me the confidence to start my first project—a bookshelf made from old crates. I’m hooked!"</p>
              <p className="text-green-700 dark:text-green-300 font-semibold mt-4">— Sarah M.</p>
            </div>
            <div className="p-6 bg-green-50 dark:bg-green-900 rounded-lg shadow-md">
              <p className="text-gray-600 dark:text-gray-300 italic">"The step-by-step guides are a game-changer. I’ve already made three gifts for my family!"</p>
              <p className="text-green-700 dark:text-green-300 font-semibold mt-4">— James T.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Existing Components */}
      <Homeexplore />
      <Discover />
      <Signup />
      <Aboutbleepgot />

      {/* Final CTA */}
      <div className="w-screen py-20 bg-green-700 text-white text-center">
        <h3 className="text-4xl md:text-5xl font-bold mb-6">Ready to Craft Something Amazing?</h3>
        <p className="text-lg md:text-xl max-w-3xl mx-auto mb-8">
          Join thousands of DIY enthusiasts and unlock exclusive tutorials, project plans, and a supportive community.
        </p>
        <button className="bg-white text-green-700 px-10 py-4 rounded-full text-xl font-semibold hover:bg-gray-100 transition-transform transform hover:scale-105 shadow-lg">
          Join Now
        </button>
      </div>
    </section>
  );
};

export default Home;