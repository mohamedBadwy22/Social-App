import React, { useContext } from 'react'
import { Link } from 'react-router-dom'
import { FaMobileScreen } from "react-icons/fa6";
import { MdOutlineScreenshotMonitor } from "react-icons/md";
import { FaTabletAlt } from "react-icons/fa";
import { AuthorizedContext } from '../../Context/AuthorizedContext/AuthorizedContext';

export default function Hero() {
    let {token} =  useContext(AuthorizedContext);
  return (
    <section className="container h-screen flex justify-center items-center bg-white/25 rounded-es-full rounded-se-full">
    <div className="h-fit py-8 px-4 mx-auto text-center lg:py-16 lg:px-12">
        <div className="inline-flex justify-between items-center py-1 px-1 pr-4 mb-7 text-sm text-gray-700 bg-gray-100 rounded-full " >
            <span className="text-xs bg-primary-600 rounded-full text-white px-4 py-1.5 mr-3">New</span> <span className="text-sm font-medium">The Social App is out! See what's new</span> 
            <svg className="ml-2 w-5 h-5" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><path fill-rule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clip-rule="evenodd"></path></svg>
        </div>
        <h1 className="mb-4 text-4xl font-extrabold tracking-tight leading-none text-gray-900 md:text-5xl lg:text-6xl">We invest in the world’s potential</h1>
        <p className="mb-8 text-lg font-normal lg:text-xl sm:px-16 xl:px-48">Connect, share, and inspire with a community that brings people closer together.
Your voice matters—make it heard, anytime, anywhere.</p>
        <div className="flex flex-col mb-8 lg:mb-16 space-y-4 sm:flex-row sm:justify-center sm:space-y-0 sm:space-x-4">
            {token?<Link to="/home" className="inline-flex justify-center items-center py-3 px-5 text-base font-medium text-center text-white rounded-lg bg-primary-700 hover:bg-primary-800 focus:ring-4 focus:ring-primary-300 dark:focus:ring-primary-900">
                Home Page
            </Link>:<><Link to="/signin" className="inline-flex justify-center items-center py-3 px-5 text-base font-medium text-center text-white rounded-lg bg-primary-700 hover:bg-primary-800 focus:ring-4 focus:ring-primary-300 dark:focus:ring-primary-900">
                Sign In
                <svg className="ml-2 -mr-1 w-5 h-5" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><path fill-rule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clip-rule="evenodd"></path></svg>
            </Link>
            <Link to="/register" className="inline-flex justify-center items-center py-3 px-5 text-base font-medium text-center text-gray-900 rounded-lg border border-gray-300 hover:bg-gray-100 focus:ring-4 focus:ring-gray-100 ">
                Sign Up
            </Link>  </>}
        </div>
        <div className="px-4 mx-auto text-center md:max-w-screen-md lg:max-w-screen-lg lg:px-36 flex flex-col justify-center items-center">
            <span className="font-semibold text-gray-400 uppercase text-center">FEATURED IN</span>
            <div className="flex flex-wrap justify-center items-center mt-8 text-gray-500 sm:justify-between">
                <div className="mr-5 mb-5 lg:mb-0  hover:text-gray-800">
                   <FaMobileScreen className='text-5xl md:text-8xl ' />                        
                </div>
                <div className="mr-5 mb-5 lg:mb-0  hover:text-gray-800">
                    <FaTabletAlt className='text-5xl md:text-8xl ' />
                </div>
                <div className="mr-5 mb-5 lg:mb-0  hover:text-gray-800">
                   <MdOutlineScreenshotMonitor className='text-5xl md:text-8xl ' />                                                                                          
                </div>         
            </div>
        </div> 
    </div>
</section>
  )
}
