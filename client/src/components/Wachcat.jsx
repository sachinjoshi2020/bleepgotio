import img1 from '../assets/images/cards/three.jpg'
import { CiBookmark, CiHeart } from 'react-icons/ci'
import { IoDownloadOutline } from 'react-icons/io5'
import { Link } from 'react-router-dom'

const Wachcat = () => {
  return (
    <div className='mainContainerSetup'>
      <Link to="/picturenavigate">
        <div className='cardArea relative'>
          <img src={img1} alt='' className='w-full h-auto object-cover' />
          <div className='overlayPanel absolute inset-0 flex flex-col justify-between'>
            <div className='topOverlay p-4 w-full flex justify-between gap-4 items-center text-white'>
              <div className='userProfileImg'>
                <h3 className='text-lg sm:text-xl'>Sachin Joshi</h3>
              </div>
              <button className='text-white text-2xl sm:text-3xl'>
                <CiBookmark />
              </button>
              <button className='text-white text-2xl sm:text-3xl'>
                <CiHeart />
              </button>
            </div>

            <div className='bottomPanel p-4 text-white'>
              <button className='flex items-center bg-blue-500 w-full py-2 px-4 justify-center text-white rounded-md hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50'>
                <IoDownloadOutline className='mr-2' />
                Download
              </button>
            </div>
          </div>
        </div>
      </Link>
    </div>
  )
}

export default Wachcat;
