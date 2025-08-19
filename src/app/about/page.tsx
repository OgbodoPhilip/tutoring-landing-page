import React from 'react'
import { FaCode, FaLaptopCode } from 'react-icons/fa'

const AboutPage = () => {
  return (
    <section className=' container max-w-7xl mx-auto py-20'>
      <h1 className='text-4xl font-bold mb-8 text-center'>About Me</h1>
      

      <section className='mb-16'>
        <p className='text-lg text-secondary max-w-3xl mx-auto text-center'>
          I&apos;m passionate Full Stack Developer with expertise in building modern web applications. With a strong foundation in both frontend and backend technologies, Icreate seamless user applications and robust server-side solutions.
        </p>
      </section>

      <section className='mb-16 '>
        <h2 className='section-title'>Skills</h2>
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'>
          <div className='bg-white dark:bg-dark/50 p-6 rounded-lg shadow-md hover:shadow-xl transition-colors'>
            <FaCode className='h-8 w-8 text-primary mb-4'/>
            <h3 className='text-xl font-semibold mb-2'>Frontend</h3>
            <ul className='text-secondary space-y-2'>
              <li>React / Next.js</li>
              <li>TypeScript</li>
              <li>Tailwind CSS</li>
              <li>HTML5 / CSS3</li>
            </ul>


          </div>

             <div className='bg-white dark:bg-dark/50 p-6 rounded-lg shadow-md hover:shadow-xl transition-colors'>
            <FaLaptopCode className='h-8 w-8 text-primary mb-4'/>
            <h3 className='text-xl font-semibold mb-2'>Backend</h3>
            <ul className='text-secondary space-y-2'>
              <li>Node JS</li>
              <li>Express JS</li>
              <li>Postgres</li>
              <li>Mongo DB</li>
            </ul>


          </div>

             <div className='bg-white dark:bg-dark/50 p-6 rounded-lg shadow-md hover:shadow-xl transition-colors'>
            <FaCode className='h-8 w-8 text-primary mb-4'/>
            <h3 className='text-xl font-semibold mb-2'>Tools & Others</h3>
            <ul className='text-secondary space-y-2'>
              <li>Git & GitHub</li>
              <li>Docker</li>
              <li>AWS & Cloud</li>
              <li>CI/CD Pipeline</li>
            </ul>


          </div>
             <div className='bg-white dark:bg-dark/50 p-6 rounded-lg shadow-md hover:shadow-xl transition-colors'>
            <FaCode className='h-8 w-8 text-primary mb-4'/>
            <h3 className='text-xl font-semibold mb-2'>Tools & Others</h3>
            <ul className='text-secondary space-y-2'>
              <li>Git & GitHub</li>
              <li>Docker</li>
              <li>AWS & Cloud</li>
              <li>CI/CD Pipeline</li>
            </ul>


          </div>

        </div>

      </section>

      <section className='mb-16'>
        <h2 className='section-title'>Experiences</h2>
        <div className='max-w-7xl mx-auto space-y-8 grid grid-cols-1 md:grid-cols-2 gap-8'>
          <div className='bg-white dark:bg-dark/50 p-6 rounded-lg shadow-md'>
          <h3 className='text-xl font-semibold mb-2 '>Senior FullStack Developer</h3>
          <p className='text-primary mb-2 '>Company Name • 2020 - Present</p>
          <ul className='text-secondary space-y-2 list-disc list-inside'>
            <li>Led development of multiple web application using React and Next.js</li>
            <li>Implemented CI/CD pipeline reducing deployment time by 50%</li>
            <li>Mentored junior developer and conducted code reviews</li>
          </ul>


          </div>

           <div className='bg-white dark:bg-dark/50 p-6 rounded-lg shadow-md'>
          <h3 className='text-xl font-semibold mb-2 '>Senior FullStack Developer</h3>
          <p className='text-primary mb-2 '>Company Name • 2020 - Present</p>
          <ul className='text-secondary space-y-2 list-disc list-inside'>
            <li>Led development of multiple web application using React and Next.js</li>
            <li>Implemented CI/CD pipeline reducing deployment time by 50%</li>
            <li>Mentored junior developer and conducted code reviews</li>
          </ul>


          </div>
          

          <div className='bg-white dark:bg-dark/50 p-6 rounded-lg shadow-md'>
          <h3 className='text-xl font-semibold mb-2 '>Senior FullStack Developer</h3>
          <p className='text-primary mb-2 '>Company Name • 2020 - Present</p>
          <ul className='text-secondary space-y-2 list-disc list-inside'>
            <li>Led development of multiple web application using React and Next.js</li>
            <li>Implemented CI/CD pipeline reducing deployment time by 50%</li>
            <li>Mentored junior developer and conducted code reviews</li>
          </ul>


          </div>

          

        </div>

      </section>


       <section className='mb-16'>
        <h2 className='section-title'>Education</h2>
        <div className='max-w-3xl mx-auto space-y-8'>
          <div className='bg-white dark:bg-dark/50 p-6 rounded-lg shadow-md'>
          <h3 className='text-xl font-semibold mb-2 '>B.Eng in Electrical Engineering</h3>
          <p className='text-primary mb-2 '>University of London • 2020 - 2023</p>
          <ul className='text-secondary space-y-2 list-disc list-inside'>
            <li>Graduated with honors. Focused on Software</li>
            <li>Designed a functional fault detection system</li>
            <li>Led a team of students in designing a auto rain system</li>
          </ul>


          </div>

         

        </div>

      </section>

      

    </section>
  )
}

export default AboutPage