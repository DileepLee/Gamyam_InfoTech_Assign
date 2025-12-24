// import React from 'react'
// import ProductData from '../assets/products.json';
// console.log(ProductData);

// const ProductsTableList = () => {
//   return (
//     <div className='bg-zinc-950 h-[100%] pb-10 w-full flex flex-col  items-center pt-30'>
//         <h1 className='font-sans text-4xl font-bold text-zinc-400'>1. The Products Table</h1>
//         <div className="bg-zinc-900 mt-10 p-4 border border-amber-600">
//             <table className="table table-sm table-border w-250 m-3">
//                 <thead className="text-center text-amber-600">
//                     <tr>
//                         <th className="text-muted">Name</th>
//                         <th className="text-muted">Price</th>
//                         <th className="text-muted">Category</th>
//                         <th className="text-muted">Stock</th>
//                         <th className="text-muted">Created</th>
//                     </tr>
//                 </thead>
//                 <tbody className='text-center mt-5'>
//                     {ProductData.map((item, index)=> (
//                         <tr key={index} className="align-middle pt-10 text-zinc-300">
//                         <td className='pt-5'>{item.name}</td>
//                         <td className='pt-5'>{item.price}</td>
//                         <td className='pt-5'>{item.category}</td>
//                         <td className='pt-5'>{item.stock}</td>
//                         <td className='pt-5'>{new Date(item.createdAt).toLocaleDateString("en-IN")}</td>
//                     </tr>
//                     ))}
//                 </tbody>
//             </table>
//         </div>
//     </div>
// )}

// export default ProductsTableList
