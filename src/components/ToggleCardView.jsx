import React, { useState } from 'react'
import ProductData from '../assets/products.json';

const ToggleCardView = () => {

const [currentPage, setCurrentPage] = useState(1);
const itemsPerPage = 6;

const indexOfLast = currentPage * itemsPerPage;
const indexOfFirst = indexOfLast - itemsPerPage;
const currentItems = ProductData.slice(indexOfFirst, indexOfLast);

const totalPages = Math.ceil(ProductData.length / itemsPerPage);
const pages = Array.from({ length: totalPages }, (_, i) => i + 1);


const [view, setView] = useState("card");

  const tagColors = [
  "bg-amber-600/20 text-amber-400 border-amber-500",
  "bg-emerald-600/20 text-emerald-400 border-emerald-500",
  "bg-sky-600/20 text-sky-400 border-sky-500",
  "bg-purple-600/20 text-purple-400 border-purple-500",
  "bg-pink-600/20 text-pink-400 border-pink-500",
];

  return (
    <div className='bg-zinc-950 h-[100%] flex flex-col justify-start pt-30 items-center'>
      <h1 className='text-amber-600 font-mono text-2xl font-bold'>PROBLEM STATEMENTS</h1>
      <div className="flex flex-row justify-start gap-3 mb-6 pt-10">
        <button onClick={() => setView("card")} className={`px-4 py-2 rounded-lg text-sm font-medium transition
            ${view === "card" ? "bg-amber-600 text-black" : "bg-zinc-800 text-zinc-300 hover:bg-zinc-700"}`}>
            Card View
        </button>
        <button onClick={() => setView("list")} className={`px-4 py-2 rounded-lg text-sm font-medium transition
            ${view === "list" ? "bg-amber-600 text-black" : "bg-zinc-800 text-zinc-300 hover:bg-zinc-700"}`}>
            List View
        </button>
      </div>
      <h1 className="font-sans text-4xl font-bold text-zinc-400">1. Product List Display</h1>
      {view === "list" && (
      <div className='bg-zinc-950 h-[100%] w-full flex flex-col items-center'>
        <h1 className='font-sans text-xl font-bold text-zinc-400 pt-5'>The Products Table</h1>
        <div className="bg-zinc-900 mt-10 p-4 border border-amber-600">
            <table className="table table-sm table-border w-250 m-3">
                <thead className="text-center text-amber-600">
                    <tr>
                        <th className="text-muted">Id</th>
                        <th className="text-muted">Name</th>
                        <th className="text-muted">Price</th>
                        <th className="text-muted">Category</th>
                        <th className="text-muted">Stock</th>
                        <th className="text-muted">Created</th>
                    </tr>
                </thead>
                <tbody className='text-center mt-5'>
                    {currentItems.map((item, index)=> (
                        <tr key={index} className="align-middle pt-10 text-zinc-300">
                        <td className='pt-5'>{item.id}</td>
                        <td className='pt-5'>{item.name}</td>
                        <td className='pt-5'>{item.price}</td>
                        <td className='pt-5'>{item.category}</td>
                        <td className='pt-5'>{item.stock}</td>
                        <td className='pt-5'>{new Date(item.createdAt).toLocaleDateString("en-IN")}</td>
                    </tr>
                    ))}
                </tbody>
            </table>
        </div>
    </div>
    )}
    {view === "card" && (
    <div className='bg-zinc-950 h-[100%] w-full flex flex-col items-center'>
        <h1 className='font-sans text-xl font-bold text-zinc-400 pt-5'>The Products Cards</h1>
        <div className="grid grid-cols-3 gap-7 mt-10 p-4 ">
            {currentItems.map((item,index)=>(
                <div key={index} className='flex flex-col justify-start items-start bg-zinc-950 hover:shadow-amber-600 hover:cursor-pointer hover:border-blue-600 shadow-xl border border-amber-600 rounded-2xl p-4'>
                    <h1 className='text-zinc-300 font-bold'>Name: <span className='text-amber-600'>{item.name}</span></h1>
                    <p className='text-zinc-300'>Price: <span className='text-indigo-500 text-sm font-medium'>{item.price}/-</span></p>
                    <p className='text-zinc-300'>Stock: <span className='text-yellow-300 text-sm font-medium'>{item.stock}</span></p>
                    <p className='text-zinc-300'>Category: <span className='text-red-300 text-sm font-medium'>{item.category}</span></p>
                    <p className='text-zinc-300'>Created Date: <span className='text-cyan-500 text-sm font-medium'>{new Date(item.createdAt).toLocaleDateString("en-IN")}</span></p>
                    <p className='text-zinc-300'>Description: <span className='text-teal-600 text-sm font-medium'>{item.description}</span></p>
                    <div className='flex flex-wrap gap-2'>
                        <p className='text-zinc-300 mr-3'>Tags: 
                         {Array.isArray(item.tags) && item.tags.map((tag,index)=>(
                            <span key={index}
                            className={`text-xs px-2 py-1 rounded-full border ml-1 ${tagColors[index % tagColors.length]}`}>
                                {tag}
                            </span>
                        ))}
                        </p>

                    </div>
                </div>
            ))}
        </div>
    </div>
  )}

    <nav className="flex justify-center mt-6">
    <ul className="inline-flex items-center -space-x-px">
      <li>
        <button disabled={currentPage === 1} onClick={() => setCurrentPage(p => Math.max(p - 1, 1))} className="px-3 py-2 border rounded-l text-sm bg-zinc-900 border-amber-600 text-amber-500 disabled:opacity-40 disabled:cursor-not-allowed">
          Prev
        </button>
      </li>
      {pages.map(p => (
        <li key={p}>
          <button onClick={() => setCurrentPage(p)} className={`px-3 py-2 border font-bold text-sm bg-zinc-900 border-amber-600 ${ p === currentPage ? "bg-amber-600 text-indigo-600" : "text-amber-400 hover:bg-amber-600/20"}`}>{p}</button>
        </li>
      ))}
      <li>
        <button disabled={currentPage === totalPages} onClick={() => setCurrentPage(p => Math.min(p + 1, totalPages))} className="px-3 py-2 border rounded-r text-sm bg-zinc-900 border-amber-600 text-amber-500 disabled:opacity-40 disabled:cursor-not-allowed">Next</button>
      </li>
    </ul>
  </nav>
</div>
  )
}

export default ToggleCardView
