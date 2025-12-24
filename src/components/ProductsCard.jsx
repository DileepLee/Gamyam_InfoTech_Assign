// import React from 'react'
// import ProductData from '../assets/products.json';

// const tagColors = [
//   "bg-amber-600/20 text-amber-400 border-amber-500",
//   "bg-emerald-600/20 text-emerald-400 border-emerald-500",
//   "bg-sky-600/20 text-sky-400 border-sky-500",
//   "bg-purple-600/20 text-purple-400 border-purple-500",
//   "bg-pink-600/20 text-pink-400 border-pink-500",
// ];


// const ProductsCard = () => {
//   return (
//     <div className='bg-zinc-950 h-[100%] pb-10 w-full flex flex-col  items-center pt-30'>
//         <h1 className='font-sans text-4xl font-bold text-zinc-400'>2. The Products Cards</h1>
//         <div className="grid grid-cols-3 gap-7 mt-10 p-4 ">
//             {ProductData.map((item,index)=>(
//                 <div key={index} className='flex flex-col justify-start items-start bg-zinc-950 hover:shadow-amber-600 hover:cursor-pointer hover:border-blue-600 shadow-xl border border-amber-600 rounded-2xl p-4'>
//                     <h1 className='text-zinc-300 font-bold'>Name: <span className='text-amber-600'>{item.name}</span></h1>
//                     <p className='text-zinc-300'>Price: <span className='text-indigo-500 text-sm font-medium'>{item.price}/-</span></p>
//                     <p className='text-zinc-300'>Stock: <span className='text-yellow-300 text-sm font-medium'>{item.stock}</span></p>
//                     <p className='text-zinc-300'>Category: <span className='text-red-300 text-sm font-medium'>{item.category}</span></p>
//                     <p className='text-zinc-300'>Created Date: <span className='text-cyan-500 text-sm font-medium'>{new Date(item.createdAt).toLocaleDateString("en-IN")}</span></p>
//                     <p className='text-zinc-300'>Description: <span className='text-teal-600 text-sm font-medium'>{item.description}</span></p>
//                     <div className='flex flex-wrap gap-2'>
//                         <p className='text-zinc-300 mr-3'>Tags: 
//                          {Array.isArray(item.tags) && item.tags.map((tag,index)=>(
//                             <span key={index}
//                             className={`text-xs px-2 py-1 rounded-full border ml-1 ${tagColors[index % tagColors.length]}`}>
//                                 {tag}
//                             </span>
//                         ))}
//                         </p>

//                     </div>
//                 </div>
//             ))}
//         </div>
//     </div>
//   )
// }

// export default ProductsCard
