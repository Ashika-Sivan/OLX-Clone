import React, { useState, useEffect, useRef } from 'react'
import './Navbar.css'
import logo from '../../assets/symbol.png'
import search from '../../assets/search1.svg'
import arrow from '../../assets/arrow-down.svg'
import searchwt from '../../assets/search.svg'
import { useAuthState } from 'react-firebase-hooks/auth'
import { auth } from '../Firebase/Firebase'
import { signOut } from 'firebase/auth'
import addBtn from '../../assets/addButton.png'
import { useNavigate } from 'react-router-dom'
import { Link } from 'react-router-dom'


const Navbar = (props) => {
  const [user] = useAuthState(auth)
  const [showDropdown, setShowDropdown] = useState(false)
  const { toggleModal, toggleModalSell } = props
  const dropdownRef = useRef(null)
 

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setShowDropdown(false)
      }
    }

    if (showDropdown) {
      document.addEventListener('mousedown', handleClickOutside)
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [showDropdown])

  const handleLogout = async () => {
    try {
      await signOut(auth)
      setShowDropdown(false)
      console.log('User logged out successfully')
    } catch (error) {
      console.error('Error logging out:', error)
    }
  }

  return (
    <div>
      <nav className="fixed z-50 w-full p-2 pl-3 pr-3 shadow-md bg-slate-100 border-b-4 border-white flex items-center gap-4">

        <img src={logo} alt="" className="w-12" />

        {/* Location Search */}
        <div className="relative ml-5">
          <img src={search} alt="" className="absolute top-4 left-2 w-5" />
          <input
            type="text"
            placeholder="Search city, area and locality.."
            className="w-[50px] sm:w-[150px] md:w-[250px] lg:w-[270px] p-3 pl-8 pr-8 border-2 border-black rounded-md placeholder:ellipsis focus:outline-none focus:border-teal-300"
          />
          <img src={arrow} alt="" className="absolute top-4 right-3 w-5 cursor-pointer" />
        </div>

        {/* Main Search */}
        <div className="relative ml-5 mr-2 flex-1">
          <input
            type="text"
            placeholder="Find Cars, Mobile Phones, and more..."
            className="w-full p-3 border-2 border-black rounded-md placeholder:ellipsis focus:outline-none focus:border-teal-300"
          />

          <div
            style={{ backgroundColor: "#002f34" }}
            className="flex justify-center items-center absolute top-0 right-0 h-full w-12 rounded-e-md"
          >
            <img src={searchwt} alt="Search icon" className="w-5 filter invert" />
          </div>
        </div>


        <div className='mx-l sm:ml-5 sm:mr-s relative lang'>
          <p className='font-bold mr-3'>English</p>
          <img src={arrow} alt="" className='w-5 cursor-pointer' />
        </div>

        {!user ? (
          <p 
            className='font-bold underline ml-5 cursor-pointer hover:text-teal-600 transition-colors' 
            style={{ color: '#002f34' }}
            onClick={toggleModal}
          >
            Login
          </p>
        ) : (
          <div className='relative' ref={dropdownRef}>
            <div 
              className='flex items-center ml-5 cursor-pointer hover:opacity-80 transition-opacity'
              onClick={() => setShowDropdown(!showDropdown)}
            >
              <p style={{ color: '#002f34' }} className='font-bold mr-1'>
                {user.displayName?.split(' ')[0] || user.email?.split('@')[0]}
              </p>
              <svg 
                className={`w-4 h-4 transition-transform ${showDropdown ? 'rotate-180' : ''}`} 
                fill="currentColor" 
                viewBox="0 0 20 20"
              >
                <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
              </svg>
            </div>

            {/* Dropdown Menu */}
            {showDropdown && (
              <div className='absolute right-0 mt-3 w-52 bg-white border border-gray-200 rounded-lg shadow-xl z-[60]'>
                <div className='p-4 border-b border-gray-200 bg-gray-50 rounded-t-lg'>
                  <p className='font-semibold text-sm text-gray-800 truncate'>
                    {user.displayName || 'User'}
                  </p>
                  <p className='text-xs text-gray-500 truncate mt-1'>
                    {user.email}
                  </p>
                </div>
                <ul className='py-2'>
                  <li 
                    className='px-4 py-2.5 hover:bg-gray-50 cursor-pointer text-sm text-gray-700 flex items-center gap-2 transition-colors'
                    onClick={() => {
                      setShowDropdown(false)
                      // Add navigation to profile if needed
                    }}
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                    </svg>
                    My Profile
                  </li>
                  <li 
                    className='px-4 py-2.5 hover:bg-gray-50 cursor-pointer text-sm text-gray-700 flex items-center gap-2 transition-colors'
                    onClick={() => {
                      setShowDropdown(false)
                      // Add navigation to ads if needed
                    }}
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                    </svg>
                    <Link></Link>
                  </li>
                  <li 
                    className='px-4 py-2.5 hover:bg-red-50 cursor-pointer text-sm text-red-600 font-semibold flex items-center gap-2 transition-colors border-t border-gray-200'
                    onClick={handleLogout}
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                    </svg>
                    Logout
                  </li>
                </ul>
              </div>
            )}
          </div>
        )}

        <img src={addBtn} onClick={user ? toggleModalSell : toggleModal}
          alt=""
          className='w-24 mx-l sm:ml-5 sm:mr-5 shadow-xl rounded-full cursor-pointer hover:scale-105 transition-transform' />

      </nav>
      <div className='w-full relative z-0 flex shadow-md p-2 pt-20 pl-10 pr-10 sm:pl-44 md:pr-44 sub-lists'>
        <ul className='list-none flex items-center justify-between w-full'>
          <div className='flex flex-shrink-0'>
            <p className='font-semibold uppercase all-cats'>All Categories</p>
            <img className='w-4 ml-2' src={arrow} alt="" />
          </div>
          <li>Cars</li>
          <li>MotorCycles</li>
          <li>Mobile Phones</li>
          <li>For Sale:Houses & Apartments</li>
          <li>Scooter</li>
          <li>Commercial & other Vehicles</li>
          <li>For rent:Houses & Apartments</li>

        </ul>

      </div>

    </div>
  )
}

export default Navbar