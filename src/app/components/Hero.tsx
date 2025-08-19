'use client'
import Image from "next/image"
import Link from "next/link"
import { FaGithub, FaLinkedin, FaTwitter } from "react-icons/fa"
import { motion } from "framer-motion"
import { fadeInUp, scaleIn } from "@/utils/animations"

function Hero() {
  return (
   <section className="py-20 container max-w-7xl mx-auto px-6">
    <div className="max-w-3xl mx-auto text-center">
        <motion.div 
        {...scaleIn}
        transition={{delay:0.2}}
        className=" flex flex-col items-center mb-4">
            <Image src="/one.jpg" alt="image" width={100} height={100} className="rounded-full mb-4 w-32 h-32 object-cover ring-1 ring-primary"/>
        </motion.div>
        <motion.h1 
        {...fadeInUp}
        transition={{delay:0.3}}
        className="text-4xl md:text-6xl font-bold mb-4">Hello, I&apos;m <span className="text-primary">Lobos XX</span></motion.h1>
        <motion.p 
        {...fadeInUp}
        transition={{delay:0.5}}
        className="text-xl md:text-2xl text-gray-600 dark:text-gray-300 mb-8">Software Enginer 🟡 UI/UX Enthusiast 🟠 Open Source Contributor 🔴</motion.p>
        <div className="flex justify-center space-x-4 mb-8">
           <Link href="https://google.com" target="_blank" className="text-2xl text-gray-800 hover:text-primary dark:text-gray-300 transition-colors duration-200"><FaGithub/></Link>
           <Link href="https://google.com" target="_blank" className="text-2xl text-gray-800 hover:text-primary dark:text-gray-300 transition-colors duration-200"><FaLinkedin/></Link>
           <Link href="https://google.com" target="_blank" className="text-2xl text-gray-800 hover:text-primary dark:text-gray-300 transition-colors duration-200"><FaTwitter/></Link>

        </div>
        <div
         
        className="flex flex-col justify-center md:flex-row gap-5" >
            <Link 
           
            href="/projects" className="bg-primary font-bold inline-block w-full md:w-auto text-white px-8 py-3 rounded-lg hover:bg-primary/70 transition-colors duration-200"> View Projects</Link>
            <Link href="/projects" className="bg-gray-500 font-bold inline-block w-full md:w-auto text-white px-8 py-3 rounded-lg  hover:bg-gray-800 transition-colors"> Contact Me</Link>
            
        </div>
    </div>
   </section>
  )
}

export default Hero