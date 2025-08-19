import Link from 'next/link'
import React from 'react'
import { FaGithub, FaLinkedin, FaTwitter } from "react-icons/fa"


const Footer = () => {
  return (
    <footer className='bg-white dark:bg-dark border-t border-gray-200 dark:border-gray-800'>
        <div className='container max-w-7xl mx-auto px-4 py-8'>
            <div className='flex flex-col md:flex-row justify-between items-center'>
                <div className='mb-4 md:mb-0 text-center'>
                    <Link href="/" className='text-xl font-bold text-primary '>DevFolio&trade;</Link>
                    <p className='text-sm text-secondary mt-1'>{new Date().getFullYear()} DevFolio. All right Reserved</p>

                </div>
                <div className="flex space-x-6">
           <Link href="https://google.com" target="_blank" className="text-2xl text-gray-800 hover:text-primary dark:text-gray-300 transition-colors duration-200"><FaGithub/></Link>
           <Link href="https://google.com" target="_blank" className="text-2xl text-gray-800 hover:text-primary dark:text-gray-300 transition-colors duration-200"><FaLinkedin/></Link>
           <Link href="https://google.com" target="_blank" className="text-2xl text-gray-800 hover:text-primary dark:text-gray-300 transition-colors duration-200"><FaTwitter/></Link>

        </div>

            </div>

        </div>

    </footer>
  )
}

export default Footer 