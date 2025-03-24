import { useEffect, useRef, useState } from 'react';
import ParentComponent from '../components/swiperapi/Slidesdata';
import Wachcat from '../components/Wachcat';
import axios from 'axios';

const Watch = () => {
  const toLocalVideoRef = useRef(null);
  const [productsImg, setProductsImg] = useState([]);

  useEffect(() => {
    // Video stream setup
    navigator.mediaDevices.getUserMedia({ video: true, audio: true })
      .then((stream) => {
        toLocalVideoRef.current.srcObject = stream;
        toLocalVideoRef.current.play();
      })
      .catch((err) => console.error("Error accessing media devices:", err));

    // Fetch product data
    axios.get('https://fakestoreapi.com/products')
      .then((response) => setProductsImg(response.data))
      .catch((err) => console.error("Error fetching products:", err));
  }, []);

  return (
    <div className="bg-gradient-to-br from-gray-100 via-blue-50 to-purple-50 text-gray-900 font-Roboto min-h-screen p-6 md:p-12">
      {/* Header Section */}
      <header className="text-center mb-20 animate-fade-in">
        <h1 className="text-5xl md:text-6xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">
          Welcome to the Watch Platform
        </h1>
        <p className="mt-4 text-xl text-gray-700 max-w-2xl mx-auto">
          Discover a world of premium products and connect effortlessly with our state-of-the-art video call technology.
        </p>
      </header>

      {/* Custom Components */}
      <section className="mb-16">
        <ParentComponent />
        <Wachcat />
      </section>

      {/* Video Call Section */}
      <section className="bg-white shadow-2xl rounded-2xl p-10 mt-16 max-w-5xl mx-auto transform transition-all hover:shadow-3xl">
        <h2 className="text-4xl font-bold text-center text-gray-800 mb-6">
          Immersive Video Call Experience
        </h2>
        <p className="text-center text-gray-600 mb-8 max-w-lg mx-auto">
          Enjoy crystal-clear video calls with friends, family, or colleagues, powered by cutting-edge technology.
        </p>
        <div className="flex justify-center mb-8">
          <video
            ref={toLocalVideoRef}
            muted
            className="rounded-xl shadow-lg w-full max-w-4xl border-4 border-blue-100"
          />
        </div>
        <div className="text-center">
          <button className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-10 py-4 rounded-full text-lg font-semibold hover:from-blue-700 hover:to-purple-700 transition-all duration-300 focus:outline-none focus:ring-4 focus:ring-blue-300">
            Start Your Call Now
          </button>
        </div>
      </section>

      {/* Product Showcase Section */}
      <section className="mt-20">
        <h3 className="text-4xl font-bold text-center text-gray-800 mb-12">
          Explore Our Premium Product Collection
        </h3>
        <p className="text-center text-gray-600 mb-10 max-w-3xl mx-auto">
          Browse through our carefully curated selection of high-quality products designed to elevate your lifestyle.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {productsImg.length > 0 ? (
            productsImg.map((item) => (
              <div
                className="bg-white rounded-xl shadow-lg overflow-hidden transition-all transform hover:scale-105 hover:shadow-2xl animate-slide-up"
                key={item.id}
              >
                <img
                  className="w-full h-64 object-cover transition-transform duration-300 hover:scale-110"
                  src={item.image}
                  alt={item.title}
                />
                <div className="p-6">
                  <h2 className="text-xl font-semibold text-gray-800 mb-3 truncate">
                    {item.title}
                  </h2>
                  <p className="text-gray-600 text-sm mb-4">
                    {item.description.slice(0, 100)}...
                  </p>
                  <div className="flex justify-between items-center">
                    <span className="text-lg font-bold text-blue-600">${item.price}</span>
                    <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-all duration-200">
                      Add to Cart
                    </button>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <p className="text-center text-gray-500 col-span-full">Loading products...</p>
          )}
        </div>
      </section>

      {/* Footer Section */}
      <footer className="mt-24 text-center text-gray-600">
        <p className="text-lg">
          © {new Date().getFullYear()} Watch Platform. All rights reserved.
        </p>
        <p className="mt-2">
          Built with ❤️ by the xAI team to bring you closer to what matters.
        </p>
      </footer>
    </div>
  );
};

export default Watch;