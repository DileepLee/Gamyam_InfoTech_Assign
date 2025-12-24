import React from 'react'

const Home = () => {
  return (
    <div className="bg-zinc-950 h-[100vh] w-full flex flex-row justify-center items-center">
        <div className="flex flex-col justify-start items-start max-w-xl">
            <button className='bg-zinc-800 border border-white p-2 text-gray-300'><span className='text-amber-600'>—— </span> Frontend / React JS Developer</button>
            <h1 className="font-semibold font-sans text-4xl md:text-5xl text-white text-start leading-snug">Thanks for giving this opportunity</h1>
            <p className='text-white font-semibold mt-3'>This assignment project has been built using my core strengths in React JS, demonstrating my ability to write clean, maintainable code and to implement modern, responsive UI styling with Tailwind CSS, aligned with the expectations of the React JS Developer role.</p>
            <button className='p-3 border-amber-600 border mt-5 text-white font-semibold hover:cursor-pointer transform transition-transform ease-out duration-200 hover:scale-95'>Contact Me</button>
        </div>
        <div className="flex flex-col justify-center items-center ml-10">
            <div className="relative">
                <img className="h-80 w-[30rem] m-1 object-cover" src="https://cdn.prod.website-files.com/67fcc7f7adda3bf7cd2b667b/6805fc31651959cf1b2dbec7_Website%20intro%20pic.png" alt="Not Found"/>
                <div className="absolute -bottom-3 -left-3 w-48 h-24 border-l-[18px] border-b-[18px] border-amber-600" />
                <div className="absolute -top-3 -right-3 w-48 h-24 border-r-[18px] border-t-[18px] border-amber-600" />
            </div>
        </div>
    </div>
  )
}

export default Home
