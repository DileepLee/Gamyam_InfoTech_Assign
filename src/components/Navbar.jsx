import React from 'react'

const Navbar = () => {
  return (
    <>
    <div className='bg-zinc-900 h-[100] w-full flex flex-row justify-between items-center'>
        <div className='flex flex-row justify-start items-center'>
            {/* <h1 className='text-3xl font-bold m-3 text-red-600'>Gamyam Info Tech</h1> */}
            <img className='ml-16 h-9 mt-1 w-32 ' src="https://cdn.prod.website-files.com/67fcc7f7adda3bf7cd2b667b/67fcff30e3e09d6326b6076e_White%20G-p-800.png" alt="NotFound" />
        </div>
        <div className='flex flex-row justify-between items-center'>
          <button className='bg-amber-600 tex-white font-semibold m-3 mr-16 p-3 w-40 text-white rounded hover:cursor-pointer transform transition-transform duration-200 ease-out hover:scale-90'>Contact Me</button>
        </div>
    </div>
    </>
  )
}

export default Navbar
