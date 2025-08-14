import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <div className="text-slate-900 bg-white min-h-screen relative text-sm md:text-bsse">
      <header className="flex justify-between gap-8 p-8 max-w-[1000px] mx-auto w-full">
       <h1 className="text-2xl sm:text-3xl md:text-4xl">Kent Maths Tutoring</h1>
       <button className="card-button-secondary px-4 py-2 rounded-full whitespace-nowrap opacity-0 pointer-events-none">Book a Session</button>
       <div className="fixed top-8 right-8">
        <button className="card-button-secondary px-4 py-2 rounded-full whitespace-nowrap">Book a Session</button>
       </div>
      </header>


      <main className="flex flex-col">
      <section id="hero" className="flex flex-col gap-8 px-8 py-16 sm:py-20 md:py-24 max-w-[1000px] mx-auto w-full">
        <div className="text-center font-medium flex flex-col items-center gap-2 ">
          <h2 className="text-6xl sm:text-7xl md:text-8xl">Achievement into Excellence</h2>
          <h4 className="text-4xl sm:text-5xl md:text-6xl text-orange-400">and beyong</h4>
        </div>

        <p className="text-center max-w-[600px] w-full mx-auto"><span className="font-semibold">Book a one-on-one mrivate maths lesson</span> with james, a qualified Engineer and Math Teacher with over 13 years of tutoring experience</p>

        <div className="flex items-center gap-4 flex-wrap justify-center">
          <div className="tag rank px-2 py-0.5 sm:py-2 rounded-full sm:text-lg md:text-xl"> MIT & Cambridge</div>
          <div className="tag rank px-2 py-0.5 sm:py-2  rounded-full sm:text-lg md:text-xl"> Years 5 - 13</div>
          <div className="tag rank px-2 py-0.5 sm:py-2  rounded-full sm:text-lg md:text-xl">In-person & Online</div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-8 w-fit mx-auto my-4">
          <button className="card-button-secondary px-4 py-2 rounded-full text-xl sm:text-2xl md:text-3xl">What I Teach</button>
          <button className="card-button-primary px-4 py-2 rounded-full text-xl sm:text-2xl md:text-3xl">Book a Session</button>
        </div>

        <div className="w-fit mx-auto my-4 flex flex-col items-center gap-4">
          <p className="indie text-slate-600">Scroll for more</p>
          <div className="w-[5px] h-[100px] rounded-lg bg-linear-to-b from-orange-400 to-transparent"></div>
        </div>

      </section>

      <section id="maths" className="bg-slate-950 text-white px-8 py-14 sm:py-20 md:py24">
        <div className="w-full mx-auto max-w-[1000px] flex flex-col gap-8 ">
          <p className="tag rank rounded-full px-4 py-2 text-center mx-auto">From catch up to acceleration</p>
          <div className="flex flex-col gap-2">
            <h3 className="text-6xl sm:text-7xl md:text-8xl mx-auto text-center text-white">What I Teach</h3>
            <p className="text-center mx-auto">I have the experience to teach you what you need to know</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-16 my-10">
          <div className="border border-solid border-slate-700 hover:border-amber-400 p-4 rounded-lg duration-200 flex flex-col gap-4 group">
            <h4 className="bg-slate-950 border border-solid border-slate-700 w-fit rounded-lg px-4 py-2 sm:text-4xl md:text-5xl -mt-8 text-xl group-hover:border-amber-400 duration-200">NCEA</h4>
            <p>&rarr; Personalized support for level 1, 2 and 3 </p>
            <p>&rarr;Focus on internal assessments, exams and credits</p>
            <p>&rarr;Assistance with problem-solving techniques and past exam questions</p>
            <p>&rarr;Guidance on achieving Merit and Excellence Standards</p>
          </div>

          <div className="border border-solid border-slate-700 hover:border-amber-400 p-4 rounded-lg duration-200 flex flex-col gap-4 group">
            <h4 className="bg-slate-950 border border-solid border-slate-700 w-fit rounded-lg px-4 py-2 sm:text-4xl md:text-5xl -mt-8 text-xl group-hover:border-amber-400 duration-200">International Some</h4>
            <p>&rarr; Personalized support for level 1, 2 and 3 </p>
            <p>&rarr;Focus on internal assessments, exams and credits</p>
            <p>&rarr;Assistance with problem-solving techniques and past exam questions</p>
            <p>&rarr;Guidance on achieving Merit and Excellence Standards</p>
          </div>

          <div className="border border-solid border-slate-700 hover:border-amber-400 p-4 rounded-lg duration-200 flex flex-col gap-4 group">
            <h4 className="bg-slate-950 border border-solid border-slate-700 w-fit rounded-lg px-4 py-2 sm:text-4xl md:text-5xl -mt-8 text-xl group-hover:border-amber-400 duration-200">Cambridge</h4>
            <p>&rarr; Personalized support for level 1, 2 and 3 </p>
            <p>&rarr;Focus on internal assessments, exams and credits</p>
            <p>&rarr;Assistance with problem-solving techniques and past exam questions</p>
            <p>&rarr;Guidance on achieving Merit and Excellence Standards</p>
          </div>


          <div className="border border-solid border-slate-700 hover:border-amber-400 p-4 rounded-lg duration-200 flex flex-col gap-4 group">
            <h4 className="bg-slate-950 border border-solid border-slate-700 w-fit rounded-lg px-4 py-2 sm:text-4xl md:text-5xl -mt-8 text-xl group-hover:border-amber-400 duration-200">General</h4>
            <p>&rarr; Personalized support for level 1, 2 and 3 </p>
            <p>&rarr;Focus on internal assessments, exams and credits</p>
            <p>&rarr;Assistance with problem-solving techniques and past exam questions</p>
            <p>&rarr;Guidance on achieving Merit and Excellence Standards</p>
          </div>
          
        </div>
        <div className="flex justify-center items-center">
<button className=" w-fit mx-auto rounded-full px-8 py-4  text-xl sm:text-2xl md:text-3xl card-button-secondary">Book a Session</button>

        </div>
      </section>


 <section id="reviews" className="flex bg-amber-500 flex-col gap-4 px-4 py-6 sm:py-10 md:py-10  w-full mx-auto">
      <p className="tag rank px-2 py-2 rounded-full text-center mx-auto">Stories of Success</p>
      <div className="flex flex-col gap-2">
        <h3 className="text-6xl sm:text-7xl md:text-8xl mx-auto text-center">What Students Say</h3>
        <p className="mx-auto text-center md:text-xl">See what my students say about our classes</p>
      </div>
      <div className="flex flex-col gap-4">
       
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-2 lg:grid-cols-3 ">
          <div className="card1 p-4 rounded-2xl flex flex-col gap-3">
            <div className="flex items-center gap-4 justify-between flex-wrap">
              <p className="indie text-3xl sm:text-4xl md:text-5xl">Olivia</p>
              <p className="tag dark rounded-full px-2 py-1">Student</p>
            </div>
            <p>I wanted to find a tutor who could help advance my daughters mathematics ability beyond
              her current age level and stimulate her with more challenging material. James did an
              excellent job of helping Olivia to build her enthusiam and ability in Maths.</p>
          </div>
          <div className="card1 p-4 rounded-2xl flex flex-col gap-3">
            <div className="flex items-center gap-4 justify-between flex-wrap">
              <p className="indie text-3xl sm:text-4xl md:text-5xl">Dani</p>
              <p className="tag dark rounded-full px-2 py-1">Student</p>
            </div>
            <p>I felt that school was starting to get more challenging and I was unable to pass all my
              exams without some extra assistance. My sessions with Bridget were very supportive and
              enjoyable and it helped make completing all my homework and studying super easy.</p>
          </div>
          <div className="card1 p-4 rounded-2xl flex flex-col gap-3">
            <div className="flex items-center gap-4 justify-between flex-wrap">
              <p className="indie text-3xl sm:text-4xl md:text-5xl">Doug</p>
              <p className="tag dark rounded-full px-2 py-1">Student</p>
            </div>
            <p>I felt that school was starting to get more challenging and I was unable to pass all my
              exams without some extra assistance. My sessions with Bridget were very supportive and
              enjoyable and it helped make completing all my homework and studying super easy.</p>
          </div>
        </div>
       
     
     


      </div>
    </section>

    <section id="services" className="flex flex-col gap-4 p-8">
    <Link href="/contact" className="tag rank rounded-full px-4 py-2 text-center mx-auto">Book Today</Link>
    <p className="indie text-2xl sm:text-3xl md:text-4xl mx-auto text-center">Send me a Message</p>
    <h3 className="text-5xl sm:text-6xl md:text-7xl mx-auto text-center">+1 303 677 7366</h3>
    </section>

    <section className="py-20  place-items-center ">
     <div className="space-y-4 sm:flex sm:flex-cols justify-between gap-5">
      <a
          className="flex items-center gap-2 bg-blue-50 rounded-full p-2  border border-solid border-transparent hover:border-blue-500 duration-200"
          href="https://google.com"
          target="_blank"
          rel="noopener noreferrer"
        >
          <Image className="max-w-[50px] rounded-full"
            aria-hidden
            src="/one.jpg"
            alt="pc"
            width={50}
            height={50}
          />
          <p className="font-bold">Linkedin</p>
          <i className="fa-brands fa-linkedin-in"></i>
        </a>
      <a
          className="flex items-center gap-2 bg-blue-50 rounded-full p-2  border border-solid border-transparent hover:border-blue-500 duration-200"
          href="https://google.com"
          target="_blank"
          rel="noopener noreferrer"
        >
          <Image className="max-w-[50px] rounded-full"
            aria-hidden
            src="/one.jpg"
            alt="pc"
            width={50}
            height={50}
          />
          <p className="font-bold">Linkedin</p>
          <i className="fa-brands fa-linkedin-in"></i>
        </a>
      <a
          className="flex items-center gap-2 bg-blue-50 rounded-full p-2  border border-solid border-transparent hover:border-blue-500 duration-200"
          href="https://google.com"
          target="_blank"
          rel="noopener noreferrer"
        >
          <Image className="max-w-[50px] rounded-full"
            aria-hidden
            src="/one.jpg"
            alt="pc"
            width={50}
            height={50}
          />
          <p className="font-bold">Linkedin</p>
          <i className="fa-brands fa-linkedin-in"></i>
        </a>
     </div>
    </section>





      </main>


      <footer className="row-start-3 flex gap-[24px] flex-wrap items-center justify-center">
        <a
          className="flex items-center gap-2 hover:underline hover:underline-offset-4"
          href="https://nextjs.org/learn?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
          target="_blank"
          rel="noopener noreferrer"
        >
          <Image
            aria-hidden
            src="/file.svg"
            alt="File icon"
            width={16}
            height={16}
          />
          Learn
        </a>
        <a
          className="flex items-center gap-2 hover:underline hover:underline-offset-4"
          href="https://vercel.com/templates?framework=next.js&utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
          target="_blank"
          rel="noopener noreferrer"
        >
          <Image
            aria-hidden
            src="/window.svg"
            alt="Window icon"
            width={16}
            height={16}
          />
          Examples
        </a>
        <a
          className="flex items-center gap-2 hover:underline hover:underline-offset-4"
          href="https://nextjs.org?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
          target="_blank"
          rel="noopener noreferrer"
        >
          <Image
            aria-hidden
            src="/globe.svg"
            alt="Globe icon"
            width={16}
            height={16}
          />
          Go to nextjs.org →
        </a>
      </footer>

    
    </div>
  );
}
