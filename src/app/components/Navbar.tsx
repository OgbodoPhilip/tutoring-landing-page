'use client'

import { Bars3Icon, MoonIcon, SunIcon, XMarkIcon } from '@heroicons/react/24/outline'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import React, { useState } from 'react'
import { useTheme } from '../context/ThemeContext'

const Navbar = () => {
  const {theme,toggleTheme} = useTheme()
    const [isMobileMenuOpen,setIsMobileMenuOpen] = useState<boolean>(false)
    const pathname = usePathname()
    const toggleMobileMenu = () => {
        setIsMobileMenuOpen(!isMobileMenuOpen)
    }

   const menuItems = [
    {href:"/",label:"Home"},
    {href:"/about",label:"About"},
    {href:"/projects",label:"Projects"},
    {href:"/blogs",label:"Blogs"},
    {href:"/contact",label:"Contact"},
   
   ] 
  return (
    <nav className='fixed w-full bg-gray-100 border-b border-gray-200 dark:bg-dark/80 backdrop-blur-sm z-50 '>
       <div className='container max-w-7xl mx-auto px-4 '>
       { /*desktop menu */}
       <div className='flex items-center justify-between h-14'>
        <Link href="/" className='text-xl font-bold text-primary'>PortFolio&trade;</Link>
        <div className='hidden md:flex items-center space-x-8'>
          {
            menuItems.map((item)=>{
              const isActive = pathname === item.href
              return(
                 <Link href={item.href} key={item.href} className={`hover:text-primary transition-colors font-semibold ${isActive ? 'font-extrabold text-primary':''}`}>{item.label}</Link>
              )
            })
          }
          <button onClick={toggleTheme} className='cursor-pointer p-2 rounded-lg hover:bg-gray-100 dark:text-white hover:text-primary dark:hover:bg-gray-800 transition-colors'>
            {
              theme === "dark" ? (
                <SunIcon className='w-7 h-7'/>
              ):(
                <MoonIcon className='w-7 h-7'/>
              )
            }

          </button>
        </div>


{/*mobile menu button */}
            <button onClick={toggleMobileMenu} className='text-primary md:hidden p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors cursor-pointer'>
              {
                isMobileMenuOpen ? (
                  <XMarkIcon className='w-8 h-8 '/>
                ):(
                  <Bars3Icon className='w-8 h-8'/>
                )
              }
            </button>

       </div>
        {/*mobile menu */}
        {
          isMobileMenuOpen && (
            <div className='md:hidden'>
              <div className='p-4 space-y-1'>
                {
                 menuItems.map((item)=>(
                  <div key={item.href} onClick={toggleMobileMenu}>
                    <Link href={item.href} className='block p-2 hover:text-primary transition-colors font-bold'>{item.label}</Link>
                  </div>
                 ))
                }

                <div >
                   <button onClick={toggleTheme } className='flex items-center py-2 hover:text-primary transition-colors'>
            {
              theme === "dark" ? (
              <>  <SunIcon className='w-7 h-7 mr-2 '/>Light Mode</>
              ):(
               <> <MoonIcon className='w-7 h-7 mr-2'/>Dark Mode</>
              )
            }

          </button>


                </div>

              </div>

            </div>
            
          )
        }
       </div>

    </nav>
   
  )
}

export default Navbar