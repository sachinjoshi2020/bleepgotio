import { useEffect, useState } from 'react';
import { IoBookmark, IoHeart } from 'react-icons/io5';
import img1 from '../assets/images/cards/one.jpg';
import img2 from '../assets/images/cards/two.jpg'; // Example additional image
import img3 from '../assets/images/cards/three.jpg'; // Example additional image
import logoC from '../assets/images/csnva.png';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Example array of image paths (you can replace with your actual image paths)
const imageArray = [
  img1, img2, img3, img1, img2, img3, img1, img2, img3, img1,
  img2, img3, img1, img2, img3, img1, img2, img3, img1, img2
];

const Picturenvigate = () => {
  const [imageToShare, setImageToShare] = useState(img1); // Default image to share
  const [isDownloadModalOpen, setDownloadModalOpen] = useState(false); // Modal visibility state
  const [imageDimensions, setImageDimensions] = useState(null); // For storing the image resolution
  const [downloadQuality, setDownloadQuality] = useState(''); // To store selected resolution
  
  useEffect(() => {
    // Register ScrollTrigger
    gsap.registerPlugin(ScrollTrigger);

    // GSAP Animation for Button Hover Effects
    gsap.fromTo(
      ".button",
      {
        scale: 1,
        opacity: 1
      },
      {
        scale: 1.1,
        opacity: 0.8,
        duration: 0.3,
        ease: "power1.out",
        stagger: 0.2,
        scrollTrigger: {
          trigger: ".button",
          start: "top center"
        }
      }
    );

    // GSAP Animation for Image Scaling
    gsap.fromTo(
      ".image-container",
      {
        scale: 0.9,
        opacity: 0
      },
      {
        scale: 1,
        opacity: 1,
        duration: 1,
        ease: "bounce.out"
      }
    );

    // GSAP ScrollTrigger Animation for Bottom Cards
    gsap.utils.toArray(".card").forEach(card => {
      gsap.from(card, {
        opacity: 0,
        y: 50,
        duration: 1,
        scrollTrigger: {
          trigger: card,
          start: "top 80%", // Trigger animation when the card is 80% from the top of the viewport
          end: "top 30%", // End the trigger when it's 30% from the top of the viewport
          scrub: true, // Makes the animation happen as you scroll
          markers: false // Set to true for debugging (it shows start and end markers)
        }
      });
    });
  }, []);

  // Example function for the donate button
  const handleDonate = () => {
    alert("Redirecting to donation page...");
    // Here you can add logic to navigate to a donation page, or open a modal, etc.
  };

  // Share button function
  const handleShare = () => {
    // Try the Web Share API (only works on HTTPS and mobile browsers)
    if (navigator.share) {
      navigator.share({
        title: 'Check out this awesome image!',
        text: 'I found this amazing image and thought you would like it!',
        url: imageToShare // Share the image URL
      })
      .then(() => console.log('Share successful'))
      .catch(error => console.log('Error sharing:', error));
    } else {
      alert('Web Share API not supported on this browser or device.');
      // Alternatively, implement a fallback (e.g., opening a share modal)
    }
  };

  // Download Image function with Resolution Quality Options
  const openDownloadModal = () => {
    setDownloadModalOpen(true);
  };

  const handleQualitySelect = (quality) => {
    setDownloadQuality(quality); // Store selected resolution
    setDownloadModalOpen(false); // Close the modal
    downloadImage(quality); // Trigger download after quality selection
  };

  const downloadImage = (quality) => {
    const baseUrl = imageToShare; // Assuming imageToShare is a valid image URL

    let downloadUrl;
    // Logic to change image resolution based on selected quality
    switch (quality) {
      case '320px':
        downloadUrl = `${baseUrl}?w=320`;
        break;
      case '480px':
        downloadUrl = `${baseUrl}?w=480`;
        break;
      case '720px':
        downloadUrl = `${baseUrl}?w=720`;
        break;
      default:
        downloadUrl = baseUrl; // Use original image if no quality selected
        break;
    }

    // Create a link and trigger download
    const link = document.createElement('a');
    link.href = downloadUrl;
    link.download = `image_${quality}.jpg`; // Customize filename
    link.click();
  };

  return (
    <div className="w-full min-h-screen bg-white flex flex-col items-center justify-center gap-10 py-10">
      {/* Top Section */}
      <div className="flex flex-wrap justify-center gap-10 items-center mt-5 w-full px-4">
        {/* User Detail */}
        <div className="flex justify-center items-center gap-4">
          <img src={img1} alt="" className="w-12 h-12 rounded-full object-cover" />
          <div className="text_form">
            <h2 className="font-semibold text-lg text-gray-800">Maxmilian Orlowsky</h2>
            <p className="text-sm text-gray-500">Follow</p>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex justify-center items-center gap-6">
          <button className="button flex items-center gap-3 px-5 py-3 border-2 border-gray-300 rounded-md text-gray-700 hover:bg-gray-200 focus:ring-2 focus:ring-blue-400 focus:outline-none transition-all duration-300">
            <IoBookmark className="text-xl" /> Collect
          </button>
          <button className="button flex items-center gap-3 px-5 py-3 border-2 border-gray-300 rounded-md text-gray-700 hover:bg-gray-200 focus:ring-2 focus:ring-blue-400 focus:outline-none transition-all duration-300">
            <IoHeart className="text-xl" /> Like 201
          </button>
          <button className="button flex items-center gap-3 px-5 py-3 border-2 border-gray-300 rounded-md text-gray-700 hover:bg-gray-200 focus:ring-2 focus:ring-blue-400 focus:outline-none transition-all duration-300">
            <img src={logoC} alt="" className="w-5 h-5 object-cover" /> Edit in Canva
          </button>
        </div>
      </div>

      {/* Main Image Section with GSAP Animation */}
      <div className="image-container w-full sm:w-[350px] h-[450px] sm:h-[500px] rounded-lg overflow-hidden shadow-lg mb-10">
        <img 
          src={imageToShare} 
          className="w-full h-full object-cover" 
          alt="Main Image" 
        />
      </div>

      {/* Bottom Action Buttons */}
      <div className="flex flex-wrap gap-4 justify-center w-full px-4 mb-10">
        <button className="button px-6 py-3 bg-blue-500 text-white rounded-md hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-400 transition-all duration-300">
          More Info
        </button>
        <button 
          onClick={handleShare} 
          className="button px-6 py-3 bg-green-500 text-white rounded-md hover:bg-green-600 focus:outline-none focus:ring-2 focus:ring-green-400 transition-all duration-300">
          Share
        </button>

        {/* Donate Button */}
        <button 
          onClick={handleDonate} 
          className="button px-6 py-3 bg-yellow-500 text-white rounded-md hover:bg-yellow-600 focus:outline-none focus:ring-2 focus:ring-yellow-400 transition-all duration-300">
          Donate
        </button>

        {/* Download Button */}
        <button 
          onClick={openDownloadModal} 
          className="button px-6 py-3 bg-orange-500 text-white rounded-md hover:bg-orange-600 focus:outline-none focus:ring-2 focus:ring-orange-400 transition-all duration-300">
          Download Image
        </button>
      </div>

      {/* Image Resolution Quality Selection Modal */}
      {isDownloadModalOpen && (
        <div className="fixed inset-0 flex justify-center items-center bg-black bg-opacity-50">
          <div className="bg-white p-6 rounded-lg">
            <h3 className="text-xl font-bold mb-4">Select Image Quality</h3>
            <div className="flex gap-4">
              <button 
                onClick={() => handleQualitySelect('320px')} 
                className="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600">
                320px
              </button>
              <button 
                onClick={() => handleQualitySelect('480px')} 
                className="px-4 py-2 bg-green-500 text-white rounded-md hover:bg-green-600">
                480px
              </button>
              <button 
                onClick={() => handleQualitySelect('720px')} 
                className="px-4 py-2 bg-red-500 text-white rounded-md hover:bg-red-600">
                720px
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Section for Heading and Beauty Text */}
      <div className="text-center mb-10 px-4">
        <h2 className="text-3xl font-bold text-gray-800 mb-4">Explore More Stunning Visuals</h2>
        <p className="text-lg text-gray-600 sm:w-[800px] mx-auto">
          Dive into our collection of carefully curated images, perfect for inspiration, creativity, or simply to appreciate the beauty captured in every frame. Scroll down to discover more!
        </p>
      </div>

      {/* Additional Image Cards (20 Images) */}
      <div className="flex flex-wrap gap-6 justify-center w-full px-4">
        {imageArray.map((img, index) => (
          <div key={index} className="card w-full sm:w-[300px] h-[400px] bg-gray-100 rounded-lg shadow-lg">
            <img src={img} alt={`Image ${index}`} className="w-full h-[250px] object-cover rounded-t-lg" />
            <div className="px-4 py-3">
              <h4 className="font-semibold text-lg">Image {index + 1}</h4>
              <p className="text-sm text-gray-500">Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Picturenvigate;
