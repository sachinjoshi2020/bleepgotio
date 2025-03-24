<div className='flex gap-6'>
          {user ? (
            <div className='flex gap-4 items-center'>
              <h1>Welcome, {user.email.split('@')[0]}</h1>
              <button
                title='Logout'
                onClick={logout}
                className='px-6 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 focus:outline-none focus:ring-2 focus:ring-green-400 transition duration-300 ease-in-out'
              >
                <IoLogOut />
              </button>
            </div>
          ) : (
            <div className='flex gap-4'>
              {/* Login Button */}
              <button className='px-6 py-2 bg-gray-200  rounded-lg hover:bg-gray-600 focus:outline-none focus:ring-2 focus:ring-gray-400 hover:text-white transition duration-300 ease-in-out'>
                Login
              </button>

              {/* Sign Up Button */}
              <Link
                to='/signup'
                className='px-6 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 focus:outline-none focus:ring-2 focus:ring-green-400 transition duration-300 ease-in-out'
              >
                Sign Up
              </Link>
            </div>
          )}
        </div>